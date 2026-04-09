import { Link } from 'react-router-dom';

const services = [
  { icon: 'visibility', title: 'Ophthalmology', desc: 'Advanced vision care and surgical procedures for restoring clarity and light.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'stethoscope', title: 'General Medicine', desc: 'Comprehensive internal medicine services focusing on preventive care and long-term health management.', color: 'text-primary', bg: 'bg-cyan-50', large: true, img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvj_WbrdWb-C5f4-5rWEe6HemajGITKRh6OvA6lGde3iGgVRSC3gcLlGIE5XxfD7TZBVqJZHQ2UkREcbdEi-gGffilze-iSaZ3ofMwQQJ3OCXdKjDuFjZpVjtQSRYQ2wopAgYy2NJ655JzSDF9bcL1XOoEdUSs-HHe1Lv1RClwpHidBCDTUlz6wT_UCk1RNLl0T-P5mPPxVv_fvUT16EAMlqBTtoSjN4Jfg2TJt7SB5Mjz093uVDpsYeAcdHcd_7nsV_HJavhO2cjK' },
  { icon: 'child_care', title: 'Paediatrics', desc: 'Compassionate care tailored for infants, children, and adolescents in a kid-friendly environment.', color: 'text-orange-600', bg: 'bg-orange-50' },
  { icon: 'pregnant_woman', title: 'Obstetrics & Gynaecology', desc: 'Supporting women through every stage of life with advanced maternal and gynecological care.', color: 'text-pink-600', bg: 'bg-pink-50' },
  { icon: 'egg_alt', title: 'Fertility Clinic', desc: 'Cutting-edge reproductive medicine including IVF and counseling to help families grow.', color: 'text-primary-fixed', bg: 'bg-slate-900', dark: true },
  { icon: 'pulse', title: 'Fetal Medicine', desc: 'Specialized care focusing on the diagnosis and treatment of conditions in unborn babies.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'surgical_sterilization', title: 'General Surgery', desc: 'Minimally invasive and standard surgical procedures by board-certified experts.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'dermatology', title: 'Dermatology', desc: 'Clinical and aesthetic solutions for all skin, hair, and nail conditions.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: 'monitor_heart', title: 'Anaesthesia', desc: 'Precision pain management and anesthesia for painless surgical journeys.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'dentistry', title: 'Dentistry', desc: 'Modern dental care including cosmetic, restorative, and surgical oral health treatments.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'earbuds', title: 'ENT', desc: 'Otolaryngology services for disorders of the ear, nose, throat, and related structures.', color: 'text-primary', bg: 'bg-cyan-50' },
  { icon: 'air', title: 'Pulmonology', desc: 'Advanced respiratory care for asthma, COPD, and other complex lung conditions.', color: 'text-blue-600', bg: 'bg-blue-50' },
];

function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-12 mb-20 text-center md:text-left pt-32">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-6">
            <span className="text-tertiary font-label font-bold tracking-widest uppercase text-xs">Medical Excellence</span>
            <h1 className="text-6xl font-headline font-extrabold text-on-background tracking-tight leading-tight">
              A Digital Sanctuary for <br/>
              <span className="clinical-glow-text">Holistic Healing.</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-xl leading-relaxed">
              We blend high-end technology with human-centered care to provide a comprehensive medical ecosystem designed for your wellbeing.
            </p>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img alt="Modern Hospital Interior" className="w-full h-[450px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDU2yUBd10n5NLnjNysSy9KGVOD50-BZap8iNZk1GNn_vhJcDMZOmwErABmOHTw0SohtjDHccMef3y7im6NXHRRNE5lv2o_3IjZmLMKZhQmX-NaP07d1GF8LCGhHKWDYaWqSB6IY7Sz7_mwdvw4oyG_fz6ZvSj0kQ2_HPwsj5nOh6Qr5ZqJBfDvE73lTNZVjUsjzLpBxRktDe6O6dbgt3StiGtlHSZ9bHkP2gau-dw7EJf_yrWdZ6SOFBdVaEuQrNTbQ5kdgx-WHS-" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-[1440px] mx-auto px-12 pb-20">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-headline font-bold text-on-background">Our Specialised Services</h2>
            <p className="text-on-surface-variant mt-2">World-class expertise across all clinical domains</p>
          </div>
          <div className="hidden md:flex gap-4">
            <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-white transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-white transition-colors">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className={`glass-card p-8 rounded-[2rem] flex flex-col justify-between group ${service.dark ? 'bg-slate-900 text-white border-none' : ''}`}
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6 ${service.dark ? '' : 'group-hover:scale-110 transition-transform'} ${service.color} ${service.dark ? 'bg-white/10 text-primary-fixed' : ''}`}>
                  <span className="material-symbols-outlined text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-xl font-headline font-bold mb-3">{service.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${service.dark ? 'text-slate-400' : 'text-on-surface-variant'}`}>{service.desc}</p>
              </div>
              <Link className={`inline-flex items-center font-semibold text-sm group-hover:gap-3 transition-all ${service.dark ? 'text-primary-fixed' : 'text-primary'}`} to="/specialists">
                Learn More <span className="material-symbols-outlined ml-2 text-base">east</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Services;