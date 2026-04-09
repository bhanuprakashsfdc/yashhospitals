import { Link } from 'react-router-dom';

const doctors = [
  { name: 'Dr. V. Raj Yashwanth', specialty: 'Ophthalmology', role: 'Senior Consultant', achievement: 'Pioneer in Laser Eye Precision', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAS8UU2k9nky4yzSAwuwgu5zJ0khrUPU62Ww_j1lrrOAPcS4DNp0Pwst5kv6YjyOVcJZe1ye_nH26234ahAuLyESZZaIefEpRhlCQuPg0PRWbO_OXNecK4D-C7K6Uvfig5wIbqRMLgfTTD1hSFl6KP4qrn1woRnVN_xwhNPwo3kPHMHIZKQVizWIiIb8waw6AayTVGGr-jK6f7ENe6z6g9S1Wg47CnWCC0Kw3Lsa5L3ywZr2CuHBEe569KSTfVgrGOqS3nH0bIUvrrE' },
  { name: 'Dr. G. Ramya', specialty: 'Gynaecology', role: 'Department Head', achievement: 'Excellence in Maternal Fetal Medicine', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRAj39gTJrLVYGGO9Iugf9G37Go336U75JUeP1lNfPyK4wqFHGZlagorzbYdaES4fLv7wVCHJBB1-NGnIE56Odtva37UtpiuK8mqMM_KRlbiV399E55YzEMDrP4G2cH_xXlDUr7fG_lSndwdP-t23RKJBioo0kwzFrhPeHo1LOy8wDaNcfC9TZOX9ix3L3SRrQOr44-_LwxI9cPEyn8T4lJjprdxakFUM5RLubQlYO-F9XoMWyx2Ptsyo4pRvmg78JziT9xUwD5dxU' },
  { name: 'Dr. Ankita Rachuri', specialty: 'Paediatrics', role: '', achievement: 'Gold Medalist in Child Development', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_AcykKYxsbzO1i0GjNMgbruwKV2PaygM3HUaRJZFHBusT6nmLqhq72kpROirY4ODBrb4pVdKmv1p9VGwYobDJ7EH3NL0uI4wZvkhOl9LHCVvfA3hjvp6DoJwPoHXDn6YaUOj0bhOS_cnTYl3nZlLQIgYrfqXmVJbIZ34wFMgXB13IXiWhMr3lJ1CGpZWCPLELZoiyrgM_HHyXnqAlKUU2cgBx25cBe-RSCL9KcAdsOkBGiNeMBI3r8-4-WBv9drcj1aQtE95iZTLj' },
  { name: 'Dr. V. Navya', specialty: 'Internal Medicine', role: '', achievement: 'Expert in Preventative Wellness', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaNyB18diQUSbCd_0FIFeSTIDQ-tpjDcthuYoPCCoozFkZ83hfJpWoxcIK_bb7SBMyPJ75hh6hTcdxqqwHD9UDF-PwWR1ftaC8YgsTsDVpwZchYt1ZWHT9WdsPIsdkiPF3W6MmLh1msGiv5z80FEv6b8lwWgaDgXy6B8G5LUXbsKp1lrcgjocuZndAI6h6T0NMsCUspAinvSkWLtYk0KHhi527xXsUmlRqW29JCoVXH30kmo894pcacDKPL-zqqwKnyNM-KjhnqaSi' },
  { name: 'Dr. B. Sobha Rani', specialty: 'Oncology', role: 'Clinical Lead', achievement: 'Dedicated to Precision Oncology', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbkIENI_P-pDhd5ismecm6Qh-v_CL2BwIbrEWYPCal0N1vVQkjLUMvZgTPExYHp8CJGT1x3Uww4rMvxPNq9z3UHoLA7IUMGG0G0jeGbBE_6Svxkp5wqH-g4611qAToyfNAscI8mD1DVdCfU74V_-mJ0wlbjDcJOEx-7gQJGs03zzKQm7A_QQJYCNom_c5XCiFIVFPLjtq_lEF9D5gmUOHBKmwXYBBmrp-7r4ffOESGQJoO3JmjwzCOn3_Rc7BJhfFcvWgsiypP96Ln' },
  { name: 'Dr. G. Kishore Babu', specialty: 'Orthopaedics', role: '', achievement: 'Specialist in Joint Reconstruction', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIid3siZIdJlPqko8UcpzIXoJV6UaBzKi3yebFIIM65XEFhttu-WL84joBj-Lz8UbAqlGWEhQJEYzNQ7LArIreszncn7BCzUbf3ebd2B5yMpCxp5HFbmV6ieynZgrTjzsFNLjm-b9aTmx42dII4XAA39mJqmNdcB-5kCQBENzmlLp6nr-6blX9RvW5FohNdy5tM3TirVtSteQLm1vmZrTvPw7S8vIvllY3OhoIwD3oVK4R7glD0E5GHtsTm3PL1yXRlP4qAdGr2q3K' },
];

const filters = ['All Specialists', 'Cardiology', 'Neurology', 'Oncology', 'Pediatrics'];

function Specialists() {
  return (
    <>
      <main className="pt-32 pb-20 px-6 lg:px-12 max-w-[1920px] mx-auto">
        {/* Hero */}
        <header className="mb-16 max-w-4xl">
          <span className="text-tertiary font-label font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Medical Excellence</span>
          <h1 className="text-6xl md:text-7xl font-headline font-extrabold text-on-background tracking-tighter leading-none mb-6">
            The Hands of <br/>
            <span className="clinical-glow-text">Modern Healing.</span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl font-light leading-relaxed">
            Meet our collective of globally recognized specialists. Each physician at Yash Hospitals blends cutting-edge clinical precision with a deeply human sanctuary for your health.
          </p>
        </header>

        {/* Featured Section */}
        <section className="mb-24 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row gap-12 items-end">
            <div className="w-full lg:w-3/5 relative rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img alt="Featured Specialist" className="w-full h-[500px] object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5reBDTX7vweHW1ftMIdtXZzP8g_SkuJUZeHMZ_0PamKg8MpwGm9lJwsWDOCsj3Nu8Ccy5kTu0VsiY6T1Lpkh1UGA3ZjvxuTRxsDzJFu6xnFoZq7a3-7b7YGGA-M9KjoTjdqMeUuM0Y2fRZgKm2v0IUcU0ThNv92_xnrUhmhGWn8QPlaejfPszgwMnc8HnON8oGhlMkYrZ7afZkK-I90Kj5Il1eUOTs85aZVh7aDkgHi3e_xww3h4alTbvCFW5W9KuS-ukXYXtm9xu" />
              <div className="absolute bottom-0 left-0 w-full p-10 bg-gradient-to-t from-primary/90 to-transparent">
                <h3 className="text-white text-3xl font-headline font-bold">Featured Specialist</h3>
                <p className="text-primary-fixed font-label mt-2">Pioneering Minimally Invasive Surgery</p>
              </div>
            </div>
            <div className="w-full lg:w-2/5 pb-10">
              <div className="glass-card p-10 rounded-[2rem]">
                <span className="material-symbols-outlined text-primary text-4xl mb-4">star</span>
                <h2 className="text-2xl font-headline font-bold mb-4">Patient Choice 2024</h2>
                <p className="text-on-surface-variant leading-relaxed mb-8">
                  Dr. V. Raj Yashwanth has been recognized for 500+ successful robotic surgeries this year, maintaining a 99% patient satisfaction score.
                </p>
                <Link to="/our-story" className="bg-surface-container-highest text-on-surface-variant font-headline font-bold px-8 py-4 rounded-full hover:bg-surface-container transition-all inline-block">
                  Read the Story
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="mb-12 flex flex-wrap gap-4 items-center">
          <span className="text-on-surface-variant font-label font-medium mr-4">Filter By Specialty:</span>
          {filters.map((filter, idx) => (
            <button 
              key={idx} 
              className={`px-6 py-2 rounded-full font-label text-sm transition-colors ${idx === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}
            >
              {filter}
            </button>
          ))}
        </section>

        {/* Doctor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {doctors.map((doctor, idx) => (
            <div key={idx} className="glass-card rounded-[2rem] p-6 group">
              <div className="relative h-72 rounded-2xl overflow-hidden mb-6">
                <img alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={doctor.img} />
                {doctor.role && (
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">{doctor.role}</div>
                )}
              </div>
              <div className="px-2">
                <h3 className="text-2xl font-headline font-bold mb-1">{doctor.name}</h3>
                <p className="text-primary font-label text-sm font-semibold mb-4 uppercase tracking-tighter">{doctor.specialty}</p>
                <div className="flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined text-sm text-tertiary">workspace_premium</span>
                  <span className="text-xs text-on-surface-variant">{doctor.achievement}</span>
                </div>
                <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-3 rounded-xl font-headline font-bold text-sm shadow-lg shadow-primary/20">
                  View Full Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

export default Specialists;