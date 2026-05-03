import { getEmailTemplates } from '@/lib/cosmic'
import TemplateCard from '@/components/TemplateCard'

export default async function TemplatesPage() {
  const templates = await getEmailTemplates()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">📧 Email Templates</h1>
        <p className="text-gray-600">Reusable cold email templates with different tones and use cases</p>
      </div>

      {templates.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No email templates found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      )}
    </div>
  )
}