import { siteData } from '../data/siteData';
import PageHero from '../components/PageHero';
import './Pages.css';

export default function IELTSCoaching() {
  const content = `The International English Language Testing System (IELTS) is the world's most popular English language proficiency test for higher education and global migration.

## Why Choose Our IELTS Coaching?
- Experienced Trainers with proven track records
- Complete Module Preparation (Listening, Reading, Writing, Speaking)
- Small Batch Size for personalized attention
- Regular Mock Tests with detailed feedback

## Test Formats
1. **IELTS Academic:** For students applying for higher education or professional registration in an English-speaking environment.
2. **IELTS General Training:** For those going to English-speaking countries for secondary education, work experience, or migration.

Join Right Way Career Consultants today to guarantee your success and achieve your desired band score!`;

  return (
    <>
      <PageHero 
        title="IELTS Coaching" 
        subtitle="Achieve your desired band score with Yamunanagar's top-rated expert trainers."
        imageUrl="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2000"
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
              } else if (paragraph.startsWith('1. ')) {
                 return (
                  <ol key={idx} className="list-decimal pl-6 mb-4">
                    {paragraph.split('\n').map((item, i) => (
                      <li key={i} className="mb-2">{item.replace(/^\d+\.\s/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</li>
                    ))}
                  </ol>
                );
              }
              return <p key={idx} className="mb-4 text-gray-700 leading-relaxed">{paragraph}</p>;
            })}
          </div>
          
          <div className="mt-10 text-center">
             <a href="https://wa.me/917027018860" className="btn-primary" target="_blank" rel="noopener noreferrer">Book a Free Trial Class</a>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
