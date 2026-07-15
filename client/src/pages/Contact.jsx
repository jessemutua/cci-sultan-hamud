export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">Visit Us</h1>
      <p className="text-brand-600 mb-8">We'd love to welcome you this Sunday.</p>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="font-serif text-lg font-semibold text-brand-900 mb-3">Location</h2>
          <p className="text-brand-700 mb-4">CCI Sultan Hamud, along Mombasa Road, Sultan Hamud, Makueni County, Kenya.</p>

          <h2 className="font-serif text-lg font-semibold text-brand-900 mb-3 mt-6">Service Times</h2>
          <ul className="space-y-2 text-brand-700 text-sm">
            <li><strong>Sunday Corporate Prayer:</strong> 8:00am – 9:00am</li>
            <li><strong>Sunday Service:</strong> 9:00am – 12:30pm</li>
            <li><strong>Children & Teens Service:</strong> 10:00am – 11:30am</li>
            <li><strong>Wednesday Home Fellowships:</strong> 7:00pm – 8:00pm</li>
          </ul>

          <h2 className="font-serif text-lg font-semibold text-brand-900 mb-3 mt-6">Leadership</h2>
          <p className="text-brand-700 text-sm">Rev. Peter Kilonzo & Pst. Damaris Kilonzo</p>
        </div>

        <div className="rounded-lg overflow-hidden border border-brand-100 h-72 md:h-full">
          <iframe
            title="CCI Sultan Hamud location"
            className="w-full h-full"
            loading="lazy"
            src="https://www.google.com/maps?q=Sultan+Hamud,+Kenya&output=embed"
          />
        </div>
      </div>
    </div>
  );
}
