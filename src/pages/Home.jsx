import { Link } from 'react-router-dom';

const services = [
  { icon: 'visibility', title: 'Ophthalmology', desc: 'Expert eye care using advanced diagnostic and surgical technologies.' },
  { icon: 'medical_services', title: 'General Medicine', desc: 'Comprehensive diagnostic and primary healthcare for all age groups.' },
  { icon: 'child_care', title: 'Paediatrics', desc: 'Dedicated pediatric care ensuring the healthy growth of your little ones.' },
  { icon: 'female', title: 'Obstetrics & Gynaecology', desc: 'Holistic care for women\'s health through every stage of life.' },
  { icon: 'baby_changing_station', title: 'Fertility Clinic', desc: 'Advanced reproductive medicine and support for growing families.' },
  { icon: 'face_retouching_natural', title: 'Dermatology', desc: 'Advanced skin diagnostics and cosmetic dermatology treatments.' },
  { icon: 'dentistry', title: 'Dentistry', desc: 'Comprehensive dental care from preventive to surgical procedures.' },
  { icon: 'monitor_heart', title: 'Fetal Medicine', desc: 'High-precision diagnostics for maternal and fetal well-being.' },
];

const doctors = [
  { name: 'Dr. V. Raj Yashwanth', title: 'Chief Ophthalmologist', specs: ['MBBS', 'MS (Ophthal)'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaBiDbvD6OzWk_4ffn9MKNE1E7QChk0mWU3rJQ9xHNIqIch_rnX38xlU8V-OKx68sPY2qoLYV8hLAWV2VtsAT-21GSyRcoByYwwRB74OMNDLr2zP2IJFVCn6obkvMAtwC0TyC2A-1qojbSs8286_ptMc45-9ssypUADashN8TXExzWKtnGsU9UsShAQeldEz-x3WxuzDl8fOKM-iWLmeWFQyz9ytce4ToWQ_PcEPMPbFuJbkULEKkQRurL9WWDwsHIRhQ53wGkLHN' },
  { name: 'Dr. G. Ramya', title: 'Gynaecologist', specs: ['MBBS', 'DGO'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsiuSUXdyJPdSe6QinS_j7qHqhoHEgiYIcd6Pn--orh3Xa2uc8Lf-l4AH6Cd2IXWLp_OtduUIQXTfL7vWOuTP7tZolrky7_wtgjg5k-3nVJl8O8yP5gNbEo5Ekq0VJgM4W2Tzrlv9M4XSVZI4I4QNMReq0EWI09VAQkEt6QjvvKCDFlkjpj68efI-dkGlszmuSoNFD7xYsNJbIpQ6BZHr8SxSA4Zx5RPOtFZpqDr2c4vnn-8wzul9sMtAtCgF3gTULltkJ8114QJf5' },
  { name: 'Dr. Ankita Rachuri', title: 'Paediatrician', specs: ['MBBS', 'MD'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjslmbdYzFSjkt1IlV3wWPROBXeyuylT4rkNt-2X1SShaosGVm4t6GCZKjX7wG2ondVJojEhZzztUCbX6jQPO8HYG0phZJZzZksy6aQeKJGYx6121r_9nWDG9w3YMbeY-3PqQ668QfbiVmIMXl6DkO7ih8BmEsxB80fqZ5z72thnGDyzDnCVz2NCRdAWGpAEX17zqYVlcyj8EGxiASINjE7ynrquUsvmO3GNmCOclmkKCjSXoZyrymlfc4PxgtpYmSBkBe4nDC6xT' },
  { name: 'Dr. B. Sobha Rani', title: 'Surgeon', specs: ['MBBS', 'MS'], img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBi5srYOja0D_zMQkK_1fzyDXBojWmh8tpfXzMmLP-6TvbR5aDQKXDTvasJcv_8kGfhPFXsbBAEeEA2YgoLbI71OqnhGRVL2IoAYzE7y8GELX9qliSy8EihtYN7AccqLYufjXLEG6zZNC5lYzL82yKVScVVxCM3tQaC3hzbRPJANZQLkIlLOSEIRKQU1hoz3pHp8Kq0wid9ZIKJ21pDhI-9pDa-1BX1rL7-1ZqfxT-ONBLjCwa5XAnan7kj4YUWZYvIXTU0_WEzox' },
];

const testimonials = [
  { name: 'Anitha Reddy', text: 'The care and attention I received at Yash Hospitals were exceptional. The facilities feel like a luxury hotel, and the doctors are truly expert.' },
  { name: 'Suresh Kumar', text: 'The eye surgery by Dr. Yashwanth was life-changing. I felt very safe and comfortable throughout the process. Highly recommended.' },
  { name: 'Priya Sharma', text: 'Modern facilities combined with a warm, caring touch. Yash Hospitals is a sanctuary for healing. I\'m grateful for their support.' },
];

const facilities = [
  { icon: 'emergency_home', title: '24/7 Emergency', desc: 'Round-the-clock emergency services with rapid response teams.', active: true },
  { icon: 'biotech', title: 'Advanced Tech', desc: 'Latest diagnostic tools and robotic surgery systems.' },
  { icon: 'groups', title: 'Skilled Nursing', desc: 'Compassionate nursing staff trained in intensive and patient-centric care.' },
  { icon: 'volunteer_activism', title: 'Outreach', desc: 'Community-focused health camps and awareness programs.' },
];

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#c7f6ff_0%,#edfcff_60%)] -z-10"></div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px]"></div>
        
        <div className="max-w-7xl mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-tertiary font-headline font-bold tracking-[0.2em] text-xs uppercase">The Digital Sanctuary</span>
            <h1 className="font-headline font-extrabold text-6xl lg:text-8xl tracking-tight text-on-surface leading-[0.9]">
              Your Health, <br/>
              <span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Compassionate care with advanced medical excellence. Experience healthcare reimagined in our premium wellness environment.
            </p>
            <div className="flex flex-nowrap gap-4">
              <button className="clinical-glow text-on-primary px-8 py-4 rounded-full font-headline font-bold text-lg shadow-xl hover:translate-y-[-2px] transition-all">
                Book Appointment
              </button>
              <Link to="/services" className="bg-surface-container-low text-primary px-8 py-4 rounded-full font-headline font-bold text-lg hover:bg-surface-container transition-all flex items-center">
                Explore Services
              </Link>
            </div>
          </div>
          
          {/* Floating Glass Cards */}
          <div className="relative h-[600px] hidden lg:block">
            <div className="absolute top-10 right-0 w-80 p-6 glass-card rounded-[2rem] shadow-2xl z-10">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl clinical-glow flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">clinical_notes</span>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-on-surface">Digital Health</h3>
                  <p className="text-xs text-on-surface-variant">Instant access to records</p>
                </div>
              </div>
              <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                <div className="h-full w-[85%] clinical-glow"></div>
              </div>
            </div>
            
            <div className="absolute bottom-10 left-0 w-96 p-8 glass-card rounded-[3rem] shadow-2xl z-20">
              <div className="flex items-center gap-4 mb-6">
                <img alt="Doctor Profile" className="w-16 h-16 rounded-full object-cover border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKq6zUABTOpfJBO9-ZrNfCvz417Ate8HporhSHOLXjB3FOWRLPdE7SubbY13wUnE9eLNUHDcDg5M09dyvcxK7L1MJEqzhnx8w_eDK5V4AhjgUfR-7I8Z6sVKOKjbZtehR5gFfWU_vly2R9S2ZkuhUTzrpxvG-3ZVleBPsrmmtsxJFWqsWAeggA0c5OYqTJdrAg5xl6-eR9mE-3sKD_HNoLCVckpduh8XyBUaKzTg8OpRWIcirLYXrK_yd7vdHpTai8La427xTFpv9K" />
                <div>
                  <h3 className="font-headline font-bold text-lg text-on-surface">Dr. V. Raj Yashwanth</h3>
                  <p className="text-sm text-primary font-medium">Chief Ophthalmologist</p>
                </div>
              </div>
              <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-2xl">
                <span className="text-sm font-semibold">Availability</span>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">Now Active</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-surface-container-low/30 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-tertiary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">Our Specialties</span>
              <h2 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">World-Class Healthcare <span className="text-primary">At Your Service</span></h2>
            </div>
            <p className="text-on-surface-variant text-lg md:max-w-xs">Precision medicine meets luxury care in our specialized departments.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="glass-card p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:translate-y-[-8px] transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary mb-6 group-hover:clinical-glow group-hover:text-white transition-all">
                  <span className="material-symbols-outlined">{service.icon}</span>
                </div>
                <h3 className="font-headline font-bold text-xl mb-3">{service.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{service.desc}</p>
                <Link className="text-primary font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all" to="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-[4rem] group-hover:bg-primary/30 transition-all"></div>
            <img alt="Hospital Excellence" className="relative rounded-[4rem] w-full h-[600px] object-cover shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCof2XzDkoICXnDfm_diEPkOzOoYjn7gj5dsMsa_8OY_m3xWxzFCvo7yPBNdmqk9bGR-0aLKdU8IrjTo5NHuGfLTXcHs5xTsryhjJ2IpVj4ExwbRKdSjOVTk8l-9vEqW75DgV_3HfAIxqAq-CTe0w7mXtf0cWMk5AQkhcXVjZVu370lMwCdxkxUkmSDUDMl8Eji8FNlvaDuihD6B1joSsAfJeL5IaELHtbQPhMXUDpvTMPgqRks-VPmpTgumcGZ-f20euWmKfqgyoxM" />
            <div className="absolute bottom-12 -right-8 glass-card p-8 rounded-3xl shadow-2xl border border-white/20">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-primary font-headline">15+</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-tighter">Years of Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-primary font-headline">50k+</div>
                  <div className="text-xs text-on-surface-variant uppercase tracking-tighter">Patients Treated</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-10">
            <div>
              <span className="text-tertiary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">About Yash Hospitals</span>
              <h2 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight mb-6">Crafting a Legacy of <span className="text-primary">Clinical Excellence</span></h2>
              <p className="text-on-surface-variant text-lg leading-relaxed">
                Yash Hospitals stands as a beacon of advanced healthcare, combining state-of-the-art technology with deep-rooted compassion. Our mission is to provide personalized care that prioritizes your comfort and recovery.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-surface-container-low p-8 rounded-[2.5rem]">
                <h4 className="font-headline font-bold text-xl text-primary mb-4">Our Mission</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">To integrate cutting-edge medical science with humane care to improve the quality of life for our community.</p>
              </div>
              <div className="bg-surface-container-low p-8 rounded-[2.5rem]">
                <h4 className="font-headline font-bold text-xl text-primary mb-4">Our Vision</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">To be the global leader in patient-centric healthcare excellence and innovative medical research.</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                <img className="w-14 h-14 rounded-full border-4 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLHet26kMYUatID06Cu-xWfEUte2ls7fz9e_Ouwbnk59zBE5-3Is4JgpAl5hT08NrHkB8hC9BjgvvAE1pXK-9v4SG4fpFhwSS8lR5-poF0ERpStqI2-J8mQyNfCs1qxOLBHz30X7E4dkZUhrVl4ekioBCDCWXcDCJuubKeEe9pW_P6ds-HilKZW-_VrelttETJgZg-bqPKczNpdNyimM0NA35v-NHSsHd0CoR-TOdMWUsm6hjtpCFj67geRGk1EPN2__F8pFGj1HFyL" alt="" />
                <img className="w-14 h-14 rounded-full border-4 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfF8_8PUOlvhEJD9cZpAcMRs0b7Mhb4E3ko7LKwiy12ypvGuNanWxeFR5hYrthx4ntJWrut6K6_IWVIMpU2h4rJY9fUBHxVzK8mWtOgGn06lUsipICBgxhEV8Bunh_N8mlEMYusN_tXp0vA62lTwXmTI_Z4cb6bksUjbd0QP32AAy0QKe2FjcattYUF5SkYlbR-a9KbYNMY7l8EDEUTtYqB36hZwNjE725b1ei0HG1iYsgdOQpeKasLx2JxkKvXtgPD4gtl43cyepeC" alt="" />
                <img className="w-14 h-14 rounded-full border-4 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDDJFXfk1UsVbX1u3AhobHGX3ctYhNpgGsoirzuWhysMcZiSl_53le-bss244gM2PFie41gxj1-UgGXGbMkgvpwxibZGRX2WO9KAgQrLdZF20x4VM8MIqh52BwRPBx9Xi8Tcw75WwvbEGYjywhwP0z8T_DMT7VMyVuS7-8Ps-yM5mV2DnZ9nfBw6RJqcAnMCVDKWl_ow_EmV6soBLvwotBULydN0U6btxJ-OYwTb864DIcQmih7nioryhzLYIVwxjYJX0su-HDE8Tt" alt="" />
              </div>
              <div>
                <p className="text-lg font-bold">25+ Expert Doctors</p>
                <p className="text-sm text-on-surface-variant">Ready to help you anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DOCTORS CAROUSEL */}
      <section className="py-24 bg-surface relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <span className="text-tertiary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">Meet Our Experts</span>
            <h2 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">Renowned Specialists</h2>
          </div>
          <div className="flex overflow-x-auto gap-8 pb-12 hide-scrollbar snap-x">
            {doctors.map((doctor, idx) => (
              <div key={idx} className="min-w-[320px] snap-center glass-card p-6 rounded-[3rem] group">
                <div className="relative overflow-hidden rounded-[2.5rem] mb-6 aspect-[4/5]">
                  <img alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={doctor.img} />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="text-white text-sm font-bold">Specialization: {doctor.title}</span>
                  </div>
                </div>
                <h3 className="font-headline font-bold text-2xl text-on-surface">{doctor.name}</h3>
                <p className="text-primary font-semibold mb-4">{doctor.title}</p>
                <div className="flex gap-2">
                  {doctor.specs.map((spec, sidx) => (
                    <span key={sidx} className="bg-surface-container text-primary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">{spec}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS MARQUEE */}
      <section className="py-24 overflow-hidden bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-8 mb-16">
          <span className="text-tertiary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">Patient Stories</span>
          <h2 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight">Voices of Trust</h2>
        </div>
        <div className="flex gap-8 animate-scroll whitespace-nowrap overflow-hidden py-10">
          {[...testimonials, ...testimonials].map((testimonial, idx) => (
            <div key={idx} className="inline-block w-[450px] p-8 glass-card rounded-[3rem] shadow-lg shrink-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full clinical-glow flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">format_quote</span>
                </div>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-xs text-on-surface-variant">Patient</p>
                </div>
              </div>
              <p className="text-on-surface-variant italic leading-relaxed whitespace-normal">"{testimonial.text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* FACILITIES GRID */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {facilities.map((facility, idx) => (
              <div key={idx} className="space-y-6">
                <div className="w-16 h-16 rounded-3xl bg-white shadow-xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-4xl">{facility.icon}</span>
                </div>
                <h3 className="font-headline font-bold text-2xl">{facility.title}</h3>
                <p className="text-on-surface-variant text-sm">{facility.desc}</p>
                {facility.active && (
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    Always Active
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA SECTION */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          <div className="glass-card rounded-[4rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row min-h-[600px]">
            <div className="flex-1 p-12 lg:p-20 space-y-12">
              <div>
                <span className="text-tertiary font-headline font-bold tracking-widest text-xs uppercase mb-4 block">Get In Touch</span>
                <h2 className="font-headline font-extrabold text-5xl text-on-surface tracking-tight mb-8">Ready to Start Your <span className="text-primary">Health Journey?</span></h2>
              </div>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Hospital Address</h4>
                    <p className="text-on-surface-variant">Plot No. 12, Financial District, Gachibowli, Hyderabad, Telangana.</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Contact Info</h4>
                    <p className="text-on-surface-variant">+91 98765 43210<br/>contact@yashhospitals.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Working Hours</h4>
                    <p className="text-on-surface-variant">Emergency: 24/7<br/>Outpatient: 9:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
              <button className="clinical-glow text-on-primary px-10 py-5 rounded-full font-headline font-bold text-xl shadow-xl hover:translate-x-2 transition-all flex items-center gap-4">
                Book Appointment Now <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="flex-1 min-h-[400px] relative">
              <img alt="Location Map" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKdJjWC1gB81FxCyLsuLoio0SYgbkQiONElJgJwakUvXkGP6MU5did-5pvo1CS83O72VbcnsJIfXpZDimfwZ-nXwVtOHk1Yi4E8YJixE0oich9Jl-kEvenfwAy9d3RI07e5XtlPWNtgcajCu3gHafzQECUK5RuWaHyuUPVL9NB9-nCR1J4kN3DiZGqbOaPmrfSaJbq0VrMwgBQYeViBW-zlDzgtd5csuYMB83_bnt2Sw-9wJtJmCgcpe3nSP0BxdbtH7opAxn5mFF" />
              <div className="absolute inset-0 bg-primary/10 backdrop-blur-[2px]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl border-8 border-primary/20">
                  <div className="w-4 h-4 bg-primary rounded-full animate-ping"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;