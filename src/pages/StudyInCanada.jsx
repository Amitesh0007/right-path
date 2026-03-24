import { siteData } from '../data/siteData';
import PageHero from '../components/PageHero';
import './Pages.css';

export default function StudyInCanada() {
  const content = `Canada is widely recognized as one of the most attractive countries for higher education. Every year thousands of students travel to Canada to pursue academic programs at internationally respected universities and colleges.

## Why Study in Canada?
- Internationally Recognized Education
- Reasonable Tuition Fees (CAD 13,000 - 20,000 per year)
- High Quality of Life
- Work Opportunities During Study (up to 24 hours per week)

## Eligibility Requirements
To study in Canada, you must prove your proficiency in English or French. Most universities accept IELTS (usually 6.0 to 6.5), TOEFL, or PTE.

## Scholarships
- Canadian Commonwealth Scholarship
- Ontario Trillium Scholarship
- EduCanada Scholarship Program

## Post-Study Work
The Post-Graduation Work Permit (PGWP) allows you to stay and work in Canada for up to 3 years depending on the duration of your program.`;

  return (
    <>
      <PageHero 
        title="Study in Canada" 
        subtitle="Experience world-class education in a welcoming, diverse, and vibrant environment."
        imageUrl="https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=2000"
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
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i} className="mb-2">{item.replace('- ', '')}</li>
                    ))}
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
