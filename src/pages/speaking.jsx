import Head from 'next/head'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getTagColor } from '@/lib/tags'

function CloudProject({ title, description, service, cta, href, tags }) {
  return (
    <Card as="article">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Eyebrow decorate>{service}</Card.Eyebrow>
      <Card.Description>{description}</Card.Description>
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => {
            const colorClasses = getTagColor(tag)
            return (
              <span
                key={tag}
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorClasses.bg} ${colorClasses.text} ${colorClasses.darkBg} ${colorClasses.darkText}`}
              >
                {tag}
              </span>
            )
          })}
        </div>
      )}
      <Card.Cta>{cta}</Card.Cta>
    </Card>
  )
}

export default function Cloud() {
  return (
    <>
      <Head>
        <title>Cloud Projects - Shraddha Rao</title>
        <meta
          name="description"
          content="Explore my cloud computing projects built with AWS free tier and other cloud services. Showcasing infrastructure, serverless applications, and cloud-native solutions."
        />
      </Head>
      <SimpleLayout
        title="Cloud Projects"
        intro="A collection of cloud computing projects and experiments built using AWS free tier and other cloud services. These projects demonstrate my experience with cloud infrastructure, serverless architectures, containerization, and cloud-native application development."
      >
        <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
          {/* AWS Free Tier Highlight Banner */}
          <div className="mb-12 rounded-lg border border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50 p-6 dark:border-teal-800/50 dark:from-teal-900/20 dark:to-cyan-900/20">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500">
                  <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                  AWS Free Tier Projects
                </h3>
              </div>
            </div>
          </div>
          <div className="space-y-20">
            <div>
              <div className="space-y-16">
                <CloudProject
                  href="#"
                  title="Serverless Blog Platform"
                  description="A fully serverless blog application built with AWS Lambda, API Gateway, DynamoDB, and S3. Features include automatic image optimization, CDN distribution via CloudFront, and serverless authentication."
                  service="AWS Lambda, API Gateway, DynamoDB, S3, CloudFront"
                  cta="View on GitHub"
                  tags={['Serverless', 'Lambda', 'DynamoDB', 'S3', 'CloudFront']}
                />
                <CloudProject
                  href="#"
                  title="Real-time Data Pipeline"
                  description="A real-time data processing pipeline using AWS Kinesis, Lambda, and RDS. Processes streaming data with automatic scaling and cost optimization using AWS free tier services."
                  service="AWS Kinesis, Lambda, RDS, CloudWatch"
                  cta="View on GitHub"
                  tags={['Kinesis', 'Data Pipeline', 'Real-time', 'RDS']}
                />
                <CloudProject
                  href="#"
                  title="Containerized Microservices"
                  description="A microservices architecture deployed on AWS ECS Fargate with Application Load Balancer. Includes CI/CD pipeline using AWS CodePipeline and container registry with ECR."
                  service="AWS ECS Fargate, ALB, CodePipeline, ECR"
                  cta="View on GitHub"
                  tags={['ECS', 'Docker', 'Microservices', 'CI/CD']}
                />
                <CloudProject
                  href="#"
                  title="Static Site with CloudFront"
                  description="A high-performance static website hosted on S3 with CloudFront CDN distribution. Includes automated deployment pipeline and custom domain configuration with Route 53."
                  service="AWS S3, CloudFront, Route 53, CodePipeline"
                  cta="View on GitHub"
                  tags={['S3', 'CloudFront', 'CDN', 'Static Site']}
                />
              </div>
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
                Cloud Infrastructure & DevOps
              </h2>
              <div className="space-y-16">
                <CloudProject
                  href="#"
                  title="Infrastructure as Code"
                  description="AWS infrastructure defined using Terraform and CloudFormation templates. Includes VPC setup, security groups, IAM roles, and automated provisioning scripts."
                  service="Terraform, CloudFormation, AWS VPC, IAM"
                  cta="View on GitHub"
                  tags={['IaC', 'Terraform', 'CloudFormation', 'DevOps']}
                />
                <CloudProject
                  href="#"
                  title="Monitoring & Logging Dashboard"
                  description="A comprehensive monitoring solution using CloudWatch, CloudWatch Logs, and custom dashboards. Includes alerting, log aggregation, and performance metrics visualization."
                  service="AWS CloudWatch, CloudWatch Logs, SNS"
                  cta="View on GitHub"
                  tags={['Monitoring', 'CloudWatch', 'Logging', 'Observability']}
                />
                <CloudProject
                  href="#"
                  title="Serverless API with Authentication"
                  description="A secure REST API built with AWS API Gateway, Lambda, and Cognito. Features JWT authentication, rate limiting, and request validation with custom authorizers."
                  service="AWS API Gateway, Lambda, Cognito, IAM"
                  cta="View on GitHub"
                  tags={['API Gateway', 'Cognito', 'Authentication', 'JWT']}
                />
              </div>
            </div>
            <div>
              <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100 mb-8">
                Cloud Learning & Certifications
              </h2>
              <div className="space-y-16">
                <CloudProject
                  href="#"
                  title="AWS Solutions Architect Study Projects"
                  description="Hands-on projects created while preparing for AWS Solutions Architect certification. Includes multi-AZ deployments, disaster recovery setups, and cost optimization strategies."
                  service="AWS Multi-AZ, RDS, S3, EC2"
                  cta="View Projects"
                  tags={['AWS SAA', 'Architecture', 'Best Practices']}
                />
                <CloudProject
                  href="#"
                  title="Cloud Cost Optimization Experiments"
                  description="Experiments and documentation on optimizing AWS costs using reserved instances, spot instances, and right-sizing strategies. Includes cost analysis and recommendations."
                  service="AWS Cost Explorer, EC2, Lambda"
                  cta="View Documentation"
                  tags={['Cost Optimization', 'AWS', 'Best Practices']}
                />
              </div>
            </div>
          </div>
        </div>
      </SimpleLayout>
    </>
  )
}
