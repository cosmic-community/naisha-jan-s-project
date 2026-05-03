import Link from 'next/link'
import { getEmailTemplates, getCampaigns, getGeneratedEmails } from '@/lib/cosmic'
import TemplateCard from '@/components/TemplateCard'
import CampaignCard from '@/components/CampaignCard'
import EmailCard from '@/components/EmailCard'

export default async function HomePage() {
  const [templates, campaigns, emails] = await Promise.all([
    getEmailTemplates(),
    getCampaigns(),
    getGeneratedEmails(),
  ])

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 to-brand-900 rounded-2xl p-12 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Cold Email Generator
        </h1>
        <p className="text-xl text-brand-100 mb-8 max-w-2xl">
          Craft personalized cold outreach emails using customizable templates and targeted campaigns.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/templates" className="bg-white text-brand-700 px-6 py-3 rounded-lg font-semibold hover:bg-brand-50 transition-colors">
            Browse Templates
          </Link>
          <Link href="/campaigns" className="bg-brand-700 text-white border border-brand-400 px-6 py-3 rounded-lg font-semibold hover:bg-brand-800 transition-colors">
            View Campaigns
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-3xl font-bold text-brand-600">{templates.length}</div>
          <div className="text-gray-600 mt-1">Email Templates</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-3xl font-bold text-brand-600">{campaigns.length}</div>
          <div className="text-gray-600 mt-1">Active Campaigns</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-3xl font-bold text-brand-600">{emails.length}</div>
          <div className="text-gray-600 mt-1">Generated Emails</div>
        </div>
      </section>

      {/* Templates */}
      {templates.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">📧 Email Templates</h2>
            <Link href="/templates" className="text-brand-600 hover:text-brand-700 font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.slice(0, 3).map(template => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </section>
      )}

      {/* Campaigns */}
      {campaigns.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">🎯 Campaigns</h2>
            <Link href="/campaigns" className="text-brand-600 hover:text-brand-700 font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.slice(0, 3).map(campaign => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        </section>
      )}

      {/* Generated Emails */}
      {emails.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">✍️ Generated Emails</h2>
            <Link href="/emails" className="text-brand-600 hover:text-brand-700 font-medium">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emails.slice(0, 3).map(email => (
              <EmailCard key={email.id} email={email} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}