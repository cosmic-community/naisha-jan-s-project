import { getGeneratedEmails } from '@/lib/cosmic'
import EmailCard from '@/components/EmailCard'

export default async function EmailsPage() {
  const emails = await getGeneratedEmails()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">✍️ Generated Emails</h1>
        <p className="text-gray-600">Personalized cold emails generated for specific recipients</p>
      </div>

      {emails.length === 0 ? (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <p className="text-gray-500">No generated emails found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {emails.map(email => (
            <EmailCard key={email.id} email={email} />
          ))}
        </div>
      )}
    </div>
  )
}