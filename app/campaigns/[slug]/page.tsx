// app/campaigns/[slug]/page.tsx
import { getCampaign } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export default async function CampaignDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const campaign = await getCampaign(slug)

  if (!campaign) notFound()

  const goal = getMetafieldValue(campaign.metadata?.goal)
  const audience = getMetafieldValue(campaign.metadata?.target_audience)
  const industry = getMetafieldValue(campaign.metadata?.industry)
  const status = getMetafieldValue(campaign.metadata?.status)
  const defaultTemplate = campaign.metadata?.default_template

  const statusColor = status.toLowerCase() === 'active' ? 'bg-green-100 text-green-700' :
    status.toLowerCase() === 'draft' ? 'bg-gray-100 text-gray-700' :
    status.toLowerCase() === 'paused' ? 'bg-yellow-100 text-yellow-700' :
    'bg-blue-100 text-blue-700'

  return (
    <div className="max-w-4xl mx-auto">
      <Link href="/campaigns" className="text-brand-600 hover:text-brand-700 font-medium mb-6 inline-block">
        ← Back to campaigns
      </Link>

      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">{campaign.title}</h1>
          {status && (
            <span className={`px-3 py-1 text-sm font-medium rounded-full ${statusColor}`}>
              {status}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {audience && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Target Audience</label>
              <div className="text-gray-900 font-medium">{audience}</div>
            </div>
          )}
          {industry && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <label className="block text-xs font-medium text-gray-500 uppercase mb-1">Industry</label>
              <div className="text-gray-900 font-medium">{industry}</div>
            </div>
          )}
        </div>

        {goal && (
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-500 mb-2">Campaign Goal</label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-800 leading-relaxed">
              {goal}
            </div>
          </div>
        )}

        {defaultTemplate && (
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-2">Default Template</label>
            <Link href={`/templates/${defaultTemplate.slug}`} className="block bg-brand-50 border border-brand-200 rounded-lg p-4 hover:bg-brand-100 transition-colors">
              <div className="font-semibold text-brand-700">{defaultTemplate.title}</div>
              <div className="text-sm text-brand-600 mt-1">View template →</div>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}