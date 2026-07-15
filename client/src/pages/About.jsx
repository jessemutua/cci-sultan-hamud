export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="font-serif text-3xl font-bold text-brand-900 mb-2">About CCI Sultan Hamud</h1>
      <p className="text-brand-600 mb-10">Our local church, and where we fit in the CCI family.</p>

      <section className="mb-12">
        <h2 className="font-serif text-xl font-semibold text-brand-900 mb-3">Our Church</h2>
        <p className="text-brand-700 leading-relaxed mb-3">
          Christian Church International — Sultan Hamud is situated along Mombasa Road in
          Sultan Hamud, Makueni County. We are led by <strong>Rev. Peter Kilonzo</strong> and{' '}
          <strong>Pst. Damaris Kilonzo</strong>, who have shepherded this congregation with a
          heart for discipleship, family, and community impact.
        </p>
        <p className="text-brand-700 leading-relaxed">
          Our vision is a community of believers impacting the world with the gospel of our
          Lord Jesus Christ. We hold Sunday Corporate Prayer, Sunday Service, dedicated
          Children & Teens programming, and midweek Home Church Fellowships that keep our
          members connected in smaller, closer circles.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="font-serif text-xl font-semibold text-brand-900 mb-3">Our Covering: Christian Church International</h2>
        <p className="text-brand-700 leading-relaxed mb-3">
          CCI Sultan Hamud is a local church under <strong>Christian Church International (CCI)</strong>,
          founded in 1980 in Thika by Archbishop Dr. Henry Mulandi and Rev. Betty Mulandi — originally
          established as the African Christian Church of East Africa (ACCEA). What began as a small
          fellowship has grown into a movement of hundreds of churches across the country and beyond,
          with an apostolic leadership structure designed to keep the mission unified as it scales.
        </p>
        <p className="text-brand-700 leading-relaxed">
          CCI is heavily involved in missions through its African Christian Mission International
          (ACMI) arm, alongside training institutions such as the Christian Bible Institute and
          Leadership Training Institute — reflecting a wider commitment to raising leaders, not
          just gathering congregations.
        </p>
      </section>

      <section className="bg-brand-50 border border-brand-100 rounded-lg p-6">
        <h2 className="font-serif text-lg font-semibold text-brand-900 mb-4">How We Fit In</h2>
        <ol className="space-y-3 text-sm text-brand-800">
          <li className="flex gap-3">
            <span className="font-bold text-gold w-6">1.</span>
            Archbishop Dr. Henry Mulandi — Presiding Bishop, Christian Church International
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-gold w-6">2.</span>
            Diocesan Bishops — CCI is organized into dioceses (administrative, not strictly
            geographic), each overseeing at least 20 churches
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-gold w-6">3.</span>
            Regional oversight within each diocese
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-gold w-6">4.</span>
            <strong>CCI Sultan Hamud</strong> — our local church
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-gold w-6">5.</span>
            Rev. Peter & Pst. Damaris Kilonzo — Lead Pastors, plus home church fellowships and
            local ministries
          </li>
        </ol>
        <p className="text-xs text-brand-500 mt-4">
          Note: CCI's published diocese listing doesn't yet name every branch by diocese —
          we'll update this section with our specific diocesan affiliation once confirmed.
        </p>
      </section>
    </div>
  );
}
