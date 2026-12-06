import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="w-full px-margin-mobile md:px-margin-desktop py-24 md:py-32 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 space-y-8">
        <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background">
          Transforming Healthcare Delivery Across Africa
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          We're developing the next generation of healthcare leaders in Africa who excel in governance and the provision
          of quality services
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            to="/courses"
            className="font-label-bold text-label-bold bg-primary text-on-primary px-8 py-4 rounded hover:bg-primary-container transition-colors duration-200 shadow-sm inline-flex items-center justify-center"
          >
            Explore Programmes
          </Link>
          <Link
            to="/services#intake-form"
            className="font-label-bold text-label-bold text-primary px-8 py-4 border border-primary rounded hover:bg-surface-container-lowest transition-colors duration-200 inline-flex items-center justify-center"
          >
            Request Consultation for Your Organisation
          </Link>
        </div>
      </div>
      <div className="flex-1 w-full h-[400px] md:h-[500px] relative rounded-xl overflow-hidden shadow-sm">
        <img
          src={`${import.meta.env.BASE_URL}hbgp-banner.jpg`}
          alt="Healthcare leadership seminar in Africa"
          className="w-full h-full object-cover absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-container/95 via-primary-container/55 to-primary-container/10" />
        <div className="absolute inset-0 flex items-end">
          <div className="w-full px-6 pb-6 pt-16 bg-gradient-to-t from-primary-container/90 via-primary-container/60 to-transparent">
            <div className="inline-flex flex-col rounded-lg bg-primary-container/60 backdrop-blur-md border border-white/20 px-4 py-3">
              <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded font-label-bold text-label-bold text-white mb-2 border border-white/30 w-max">
                LATEST COHORT
              </span>
              <p className="text-white font-headline-sm text-headline-sm">
                Healthcare Board Governance Programme 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
