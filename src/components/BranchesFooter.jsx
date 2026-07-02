import { Mail, MapPin, Phone } from 'lucide-react';

const branches = [
  {
    id: 'dilsukhnagar',
    image: '/images/footer/footer1.png',
    alt: 'Dilsukhnagar Office',
    phone: '+91 9603183999',
    email: 'info@vidyaoverseas.com',
    address: '1st Floor, Sri Giri Complex, Beside CMR Shopping Mall, Dilsukhnagar, Hyderabad 500060.'
  },
  {
    id: 'warangal',
    image: '/images/footer/footer2.png',
    alt: 'Warangal Kakatiya Arch',
    phone: '+91 9517961999 / 9517962999',
    email: 'warangal@vidyaoverseas.com',
    address: '1st floor, Annandha Nilayam, Behind Police Parade Ground, Naimnagar, Hanamkonda-506001.'
  },
  {
    id: 'vijayawada',
    image: '/images/footer/footer3.png',
    alt: 'Vijayawada Bridge',
    phone: '+91 9063209065',
    email: 'vijayawada@vidyaoverseas.com',
    address: '2nd Floor, Chand Imprea, opp. Grand Modern Super Market, Benz Circle, MG Rd, Vijayawada, India -520010.'
  },
  {
    id: 'uppal',
    image: '/images/footer/footer4.png',
    alt: 'Vanasthalipuram Uppal Office',
    phone: '+91 6281309624 / 8309402166',
    email: 'uppal@vidyaoverseas.com',
    address: '2nd Floor, Beside Federal Bank, Vijayapuri Colony Road, Warangal Highway, Uppal, Hyderabad - 500039.'
  },
  {
    id: 'secunderabad',
    image: '/images/footer/footer5.png',
    alt: 'Secunderabad Clock Tower',
    phone: '+91 7075554186 / 7075554263',
    email: 'bowenpally@vidyaoverseas.com',
    address: 'Mahalaxmi Srinivasam, Opp. Zudio, Star Mart, Bapuji Nagar Road, New Bowenpally, Secunderabad, Hyderabad -500011.'
  },
  {
    id: 'kodad',
    image: '/images/footer/footer6.png',
    alt: 'Kodad Aerial View',
    phone: '+91 9652236984',
    email: 'kodad@vidyaoverseas.com',
    address: 'Ramya Xerox Upstair, Main Road Kodad, Suryapet Dist, Telangana - 508206.'
  }
];

const scrollingBranches = [...branches, ...branches];

const BranchesFooter = () => {
  return (
    <section className="py-16 bg-[#0054bf] text-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Our Branches</h2>
          <p className="text-lg sm:text-xl text-blue-100">Visit us at any of our convenient locations</p>
        </div>
      </div>
      <div className="relative">
        <div className="branch-marquee-track">
          {scrollingBranches.map((branch, index) => (
            <article
              key={`${branch.id}-${index}`}
              className="w-[360px] sm:w-[390px] shrink-0 rounded-[26px] overflow-hidden bg-[#0054bf] border border-white/20"
            >
              <div className="h-48 overflow-hidden">
                <img src={branch.image} alt={branch.alt} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3">
                <p className="flex items-center gap-3 text-white">
                  <span className="h-7 w-7 rounded-full bg-[#ff4d36] flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span className="text-sm leading-relaxed">{branch.phone}</span>
                </p>
                <p className="flex items-center gap-3 text-white break-all">
                  <span className="h-7 w-7 rounded-full bg-[#ff4d36] flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="text-sm leading-relaxed">{branch.email}</span>
                </p>
                <p className="flex items-start gap-3 text-white">
                  <span className="h-7 w-7 mt-1 rounded-full bg-[#ff4d36] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span className="text-sm leading-relaxed">{branch.address}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BranchesFooter;
