export async function getCredlyCertifications() {
  try {
    const credlyUsername = process.env.CREDLY_USERNAME || 'manikonda-shraddha-rao'
    
    if (!credlyUsername) {
      console.warn('Credly username not configured. Set CREDLY_USERNAME environment variable.')
      return []
    }

    const response = await fetch(`https://www.credly.com/users/${credlyUsername}/badges.json`, {
      headers: { 
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; Portfolio/1.0)'
      },
    })
    
    if (!response.ok) {
      console.warn(`Credly API error: ${response.status}`)
      return []
    }
    
    const data = await response.json()
    
    // Extract badges from response (handle different response structures)
    let badges = []
    if (Array.isArray(data)) {
      badges = data
    } else if (data.data && Array.isArray(data.data)) {
      badges = data.data
    } else if (data.badges && Array.isArray(data.badges)) {
      badges = data.badges
    } else if (data.items && Array.isArray(data.items)) {
      badges = data.items
    } else if (data.entities) {
      badges = Array.isArray(data.entities) ? data.entities : Object.values(data.entities)
    }
    
    // Helper function to safely extract string from nested objects
    const getStringValue = (obj, ...paths) => {
      for (const path of paths) {
        try {
          const keys = path.split('.')
          let value = obj
          for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
              value = value[key]
            } else {
              value = null
              break
            }
          }
          if (value != null && value !== undefined) {
            if (typeof value === 'string' && value.trim()) return value.trim()
            if (typeof value === 'object' && value.name && typeof value.name === 'string') {
              return value.name.trim()
            }
          }
        } catch (e) {
          continue
        }
      }
      return null
    }
    
    const certifications = badges
      .filter(badge => {
        // Filter out invalid badges
        if (!badge || typeof badge !== 'object') return false
        
        // Extract title from multiple possible locations
        const title = (badge.name && typeof badge.name === 'string' ? badge.name : null) ||
                      (badge.title && typeof badge.title === 'string' ? badge.title : null) ||
                      (badge.badge_name && typeof badge.badge_name === 'string' ? badge.badge_name : null) ||
                      getStringValue(badge, 'badge_template.name', 'badge_class.name', 'badge.name') ||
                      ''
        
        // Extract description if available
        const description = (badge.description || badge.desc || '').toLowerCase()
        
        // Extract category/type
        const badgeType = (badge.type || badge.badge_type || badge.category || '').toLowerCase()
        
        // Check issuer name
        const issuerName = (badge.issuer && typeof badge.issuer === 'string' ? badge.issuer : null) ||
                          (badge.issuer_name && typeof badge.issuer_name === 'string' ? badge.issuer_name : null) ||
                          (badge.issuer && typeof badge.issuer === 'object' && badge.issuer.name ? badge.issuer.name : null) ||
                          getStringValue(badge, 'badge_template.issuer.name', 'badge_class.issuer.name', 'badge.issuer.name') ||
                          ''
        
        // Comprehensive training keywords to filter out
        const trainingKeywords = /training|course|workshop|learning path|completion|attendance|tutorial|lesson|module|session|webinar|seminar|bootcamp|class|curriculum|program completion|participation|enrollment/i
        
        const titleLower = title.toLowerCase()
        const issuerLower = issuerName.toLowerCase()
        
        // Check if it's a training badge
        const isTraining = trainingKeywords.test(titleLower) ||
                          trainingKeywords.test(description) ||
                          trainingKeywords.test(badgeType) ||
                          trainingKeywords.test(issuerLower) ||
                          /^completion|^attendance|^participation/i.test(titleLower)
        
        // Exclude training badges
        if (isTraining) return false
        
        return true
      })
      .map((badge) => {
        // Extract badge information
        const badgeId = badge.id || badge.badge_id || badge.credential_id
        const badgeIdString = badgeId ? String(badgeId) : null
        
        // Extract title
        const title = (badge.name && typeof badge.name === 'string' ? badge.name : null) ||
                      (badge.title && typeof badge.title === 'string' ? badge.title : null) ||
                      (badge.badge_name && typeof badge.badge_name === 'string' ? badge.badge_name : null) ||
                      getStringValue(badge, 'badge_template.name', 'badge_class.name', 'badge.name') ||
                      'Untitled Certification'
        
        // Extract issuer - check multiple possible locations
        const issuer = (badge.issuer && typeof badge.issuer === 'string' ? badge.issuer : null) ||
                       (badge.issuer_name && typeof badge.issuer_name === 'string' ? badge.issuer_name : null) ||
                       (badge.issuer && typeof badge.issuer === 'object' && badge.issuer.name ? badge.issuer.name : null) ||
                       (badge.issuer && typeof badge.issuer === 'object' && badge.issuer.title ? badge.issuer.title : null) ||
                       getStringValue(
                         badge,
                         'badge_template.issuer.name',
                         'badge_template.issuer.title',
                         'badge_class.issuer.name',
                         'badge_class.issuer.title',
                         'badge.issuer.name',
                         'badge.issuer.title',
                         'assertion.badge.issuer.name',
                         'badge_template.badge_class.issuer.name'
                       ) ||
                       (badge.organization && typeof badge.organization === 'string' ? badge.organization : null) ||
                       (badge.organization && typeof badge.organization === 'object' && badge.organization.name ? badge.organization.name : null) ||
                       'Unknown Issuer'
        
        // Extract image URL
        const imageUrl = badge.image_url || badge.image || badge.badge_image_url ||
                         getStringValue(badge, 'badge_template.image', 'badge_class.image', 'badge.image') ||
                         null
        
        // Extract dates
        const issuedDate = badge.issued_at || badge.issued_on || badge.issued_date || null
        let formattedDate = null
        if (issuedDate) {
          const date = new Date(issuedDate)
          if (!isNaN(date.getTime())) {
            formattedDate = date.toISOString().split('T')[0]
          }
        }
        
        // Extract credential URL
        const credentialUrl = badge.url || badge.credential_url || badge.badge_url ||
          (badgeIdString ? `https://www.credly.com/badges/${badgeIdString}` : null)
        
        return {
          id: badgeIdString || `cert-${Math.random().toString(36).substr(2, 9)}`,
          title: String(title),
          issuer: String(issuer),
          imageUrl: imageUrl,
          issuedDate: formattedDate,
          credentialUrl: credentialUrl ? String(credentialUrl) : '#',
        }
      })
    
    // Sort by issued date (most recent first)
    return certifications.sort((a, b) => {
      if (!a.issuedDate && !b.issuedDate) return 0
      if (!a.issuedDate) return 1
      if (!b.issuedDate) return -1
      return new Date(b.issuedDate) - new Date(a.issuedDate)
    })
  } catch (error) {
    console.error('Error fetching Credly certifications:', error)
    return []
  }
}

