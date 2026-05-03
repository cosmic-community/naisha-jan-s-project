import Link from 'next/link'
import { Campaign } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  const goal = getMetafieldValue(campaign.metadata?.goal)
  const audience = getMetafieldValue(campaign.metadata?.target_audience)
  const industry = getMetafieldValue(campaign.metadata?.industry)
  const status = getMetafieldValue(campaign.metadata?.status)

  const statusColor = status.toLowerCase() === 'active' ? 'bg-green-100 text-green-700' :
    status.toLowerCase() === 'draft' ? 'bg-gray-100 text-gray-700' :
    status.toLowerCase() === 'paused' ? 'bg-yellow-100 text-yellow-700' :
    'bg-blue-100 text-blue-700'

  return (
    <Link href={`/campaigns/${campaign.slug}`} className="block group">
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:border-brand-500 hover:shadow-md transition-all h-full">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-semibold text-lg text-gray-900 group-hover:text-brand-600">
            {campaign.title}
          </h3>
          {status && (
            <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${statusColor}`}>
              {status}
            </span>
          )}
        </div>
        {goal && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{goal}</p>
        )}
        <div className="space-y-1 text-sm">
          {audience && (
            <div className="flex gap-2">
              <span className="text-gray-500">Audience:</span>
              <span className="text-gray-700 font-medium">{audience}</span>
            </div>
          )}
          {industry && (
            <div className="flex gap-2">
              <span className="text-gray-500">Industry:</span>
              <span className="text-gray-700 font-medium">{industry}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}