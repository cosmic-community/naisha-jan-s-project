import { getCampaigns } from '@/lib/cosmic'
import CampaignCard from '@/components/CampaignCard'

export default async function CampaignsPage() {
  const campaigns = await getCampaigns()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🎯 Campaigns</h1>
        <p className="text-gray-600">Cold outreach campaigns with goals and target audiences</p>
      </div>

      {campaigns.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No campaigns found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map(campaign => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  )
}