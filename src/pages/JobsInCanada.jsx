import { siteData } from '../data/siteData';
import PageHero from '../components/PageHero';
import './Pages.css';

export default function JobsInCanada() {
  const content = `Working in Canada offers a pathway to a high standard of living, excellent career progression, and potentially permanent residency.

## High-Demand Job Sectors
- **Technology & IT:** Software Developers, Data Analysts, IT Project Managers, Blockchain Engineers.
- **Healthcare:** Registered Nurses, Pharmacists, Physiotherapists.
- **Business & Finance:** Accountants, Marketing Managers, HR Managers.

## Post-Graduation Work Permit (PGWP)
International students who graduate from a Designated Learning Institution (DLI) can apply for a PGWP. This open work permit allows you to work for any employer in Canada for up to 3 years.

## Part-Time Jobs for Students
While studying, you can work up to 24 hours per week. Common roles include Customer Service Representatives, Retail Sales Associates, and Delivery Drivers. Typical pay rates range from CAD 15 to CAD 25 per hour.`;

  return (
    <>
      <PageHero 
        title="Jobs in Canada" 
        subtitle="Discover pathway to excellent career progression and permanent residency in high-demand sectors."
        imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000"
      />
      <div className="inner-page">
        <div className="container">
          <div className="glass-panel p-8" style={{ marginTop: '-80px', position: 'relative', zIndex: 10 }}>
            <div className="prose max-w-none">
            {content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('## ')) {
                return <h2 key={idx} className="text-2xl font-bold mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
              } else if (paragraph.startsWith('- ')) {
                return (
                  <ul key={idx} className="list-disc pl-6 mb-4">
                    {paragraph.split('\n').map((item, i) => {
                       const text = item.replace('- ', '');
                       // Handle basic bolding
                       const parts = text.split(/\*\*(.*?)\*\*/);
                       return (
                         <li key={i} className="mb-2">
                           {parts.map((part, index) => index % 2 === 1 ? <strong key={index}>{part}</strong> : part)}
                         </li>
                       );
                    })}
                  </ul>
                );
              }
              return <p key={idx} className="mb-4 text-gray-700 leading-relaxed">{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
