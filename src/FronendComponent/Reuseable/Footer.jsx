import React from "react";
import logo from "../../images/FullLogo.jpg";
import { IconBase } from "react-icons";
import { FaAngleDoubleRight } from "react-icons/fa";
import { FaLocationDot, FaMobileScreen } from "react-icons/fa6";
import { CgMail } from "react-icons/cg";
import { FiPhoneCall } from "react-icons/fi";

const allData = {
  europe: [
    "Kathmandu to London",
    "United Kingdom",
    "Kathmandu to Paris, France",
    "Kathmandu to Frankfurt, Germany",
    "Kathmandu to Amsterdam, Netherlands",
    "Kathmandu to Brussels, Belgium",
    "Kathmandu to Copenhagen, Denmark",
    "Kathmandu to Rome, Italy",
    "Kathmandu to Barcelona, Spain",
    "Kathmandu to Istanbul, Turkey",
    "Kathmandu to Milan, Italy",
    "Kathmandu to Madrid, Spain",
    "Kathmandu to Vienna, Austria",
    "Kathmandu to Zurich, Switzerland",
    "Kathmandu to Lisbon, Portugal",
  ],

  asia: [
    "Kathmandu to Delhi, India",
    "Kathmandu to Mumbai, India",
    "Kathmandu to Bangkok, Thailand",
    "Kathmandu to Kuala Lumpur, Malaysia",
    "Kathmandu to Singapore",
    "Kathmandu to Dubai, United Arab Emirates",
    "Kathmandu to Doha, Qatar",
    "Kathmandu to Abu Dhabi, United Arab Emirates",
    "Kathmandu to Hong Kong",
    "Kathmandu to Seoul, South Korea",
    "Kathmandu to Tokyo, Japan",
    "Kathmandu to Osaka, Japan",
    "Kathmandu to Bali (Denpasar), Indonesia",
    "Kathmandu to Chengdu, China",
    "Kathmandu to Colombo, Sri Lanka",
  ],

  america: [
    "Kathmandu to New York City, America",
    "Kathmandu to Los Angeles, America",
    "Kathmandu to San Francisco, United States",
    "Kathmandu to Chicago, United States",
    "Kathmandu to Dallas, United States",
    "Kathmandu to Washington DC, United States",
    "Kathmandu to Toronto, Canada",
    "Kathmandu to Vancouver, Canada",
    "Kathmandu to Calgary, Canada",
    "Kathmandu to Montreal, Canada",
    "Kathmandu to São Paulo, Brazil",
    "Kathmandu to Buenos Aires, Argentina",
    "Kathmandu to Santiago, Chile",
    "Kathmandu to Lima, Peru",
    "Kathmandu to Bogotá, Colombia",
  ],

  oceania: [
    "Kathmandu to Sydney, Australia",
    "Kathmandu to Melbourne, Australia",
    "Kathmandu to Brisbane, Australia",
    "Kathmandu to Perth, Australia",
    "Kathmandu to Adelaide, Australia",
    "Kathmandu to Canberra, Australia",
    "Kathmandu to Auckland, New Zealand",
    "Kathmandu to Christchurch, New Zealand",
    "Kathmandu to Wellington, New Zealand",
    "Kathmandu to Queenstown, New Zealand",
    "Kathmandu to Gold Coast, Australia",
    "Kathmandu to Cairns, Australia",
    "Kathmandu to Hobart, Australia",
    "Kathmandu to Darwin, Australia",
    "Kathmandu to Nadi, Fiji",
  ],

  domestic: [
    "Kathmandu to Pokhara",
    "Kathmandu to Lukla",
    "Kathmandu to Bharatpur (Chitwan)",
    "Kathmandu to Biratnagar",
    "Kathmandu to Nepalgunj",
    "Kathmandu to Bhairahawa (Lumbini)",
    "Kathmandu to Janakpur",
    "Kathmandu to Simara",
    "Kathmandu to Tumlingtar",
    "Kathmandu to Dhangadhi",
    "Kathmandu to Surkhet",
    "Pokhara to Jomsom",
    "Pokhara to Bhairahawa",
    "Nepalgunj to Jumla",
    "Nepalgunj to Simikot",
  ],

  activities: [
    "Himalayan Trekking",
    "Mountain Expeditions",
    "Cultural Sightseeing",
    "Heritage Tours",
    "Temple Visits",
    "Pilgrimage Tours",
    "Jungle Safari",
    "Wildlife Watching",
    "Paragliding Adventure",
    "White Water Rafting",
    "Mountain Biking",
    "Scenic Mountain Flights",
    "Village Homestays",
    "Yoga Retreats",
    "Meditation Retreats",
    "Photography Tours",
    "Luxury Mountain Stays",
    "Short Hill Getaways",
  ],
};
const QuickLinks = [
  "Home",
  "About",
  "Flights",
  "Hotels",
  "Holiday Packages",
  "Contact",
  "Sitemap",
];

function Footer() {
  return (
    <>
      <div className="mx-auto flex flex-col">
        <div className="grid grid-cols-4 gap-5 py-20 px-5">
          <div className="">
            <figure>
              <img className="w-40 h-30" src={logo} alt="" />
            </figure>
            <p>
              Buddha Travel & Tours aims to provide highly professional and
              personalized service for your travel, holidays, visit families and
              relatives to Indian Subcontinent and destinations worldwide.
            </p>
          </div>
          <div className="">
            <h1 className="text-blue-700 font-bold text-xl md:text-2xl">
              Quick Links
            </h1>
            <ul className="flex flex-col">
              {QuickLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-5">
                  <icon className="text-lime-500">
                    <FaAngleDoubleRight />
                  </icon>
                  <li className="text-lg text-black/70" key={index}>
                    {link}
                  </li>
                </div>
              ))}
            </ul>
          </div>

          {/* Our NEWLETTER */}
          <div className="flex flex-col items-start gap-5">
            <h1 className="text-blue-700 font-bold text-xl md:text-2xl">
              Our NEWLETTER
            </h1>
            <p>Subscribe our newsletter to know more about travel deals.</p>
            <input
              className="border border-taupe-950/50 rounded px-5 py-3 w-full"
              type="text"
              placeholder="Enter your email address"
            />
            <button className="border bg-blue-400 font-bold text-xl text-white py-3 px-6 rounded-b-xl rounded-l-xl shadow-lg text-shadow-2xs">SUBSCRIBE NOW</button>
          </div>

          {/* contact us */}
          <div className="flex flex-col gap-3">
            <h1 className="text-blue-700 font-bold text-xl md:text-2xl ">
              Contact us
            </h1>
            <p className="flex items-center gap-3 font-medium text-md">
              <FaLocationDot className="text-green-500 text-2xl" />
              kirtipur-10 dobato, Kathmandu
            </p>
            <div className="flex items-center gap-2">
              <FaMobileScreen className="text-green-500 text-2xl" />
              <a
                className="flex items-center gap-3 font-medium text-md"
                href="tel:+9779868892772"
                className="break-all text-sm md:text-base hover:text-blue-700"
              >
                +977 9868892772
              </a>
            </div>
            <div className="flex items-center gap-2">
              <FiPhoneCall className="text-green-500 text-2xl" />
              <a
                className=" font-medium text-md "
                href="tel:+9776465879879"
                className="break-all text-sm md:text-base hover:text-blue-700"
              >
                +977 6465879879
              </a>
            </div>
            <div className="flex items-center gap-2">
              <CgMail className="text-green-500 text-2xl" />
              <a
                className="font-medium text-md "
                href="mailto:atitdt00@gmail.com"
                className="break-all text-sm md:text-base hover:text-blue-700"
              >
                atitdt00@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="bg-taupe-600 grid grid-cols-4 pt-5">
          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              FLIGHTS TO EUROPE
            </h1>
            {allData.europe.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              FLIGHTS TO ASIA
            </h1>
            {allData.asia.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              FLIGHTS TO SOUTH & NORTH AMERICA
            </h1>
            {allData.america.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              FLIGHTS TO AUSTRALIA & NEW ZEALAND
            </h1>
            {allData.oceania.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              NEPAL DOMESTIC FLIGHTS
            </h1>
            {allData.domestic.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              POPULAR ACTIVITIES IN NEPAL
            </h1>
            {allData.activities.map((item, i) => (
              <p className="text-white/60 m-2" key={i}>
                {item}
              </p>
            ))}
          </div>

          <div className="m-5 max-w-90 ">
            <h1 className="text-2xl font-bold text-white pb-5">
              NEPAL TOUR PACKAGES
            </h1>
            <p className="text-white/60 m-2">PACKAGES - we list out soon</p>
          </div>
          <div className="m-5 max-w-90">
            <h1 className="text-2xl font-bold text-white pb-5">
              HOLIDAY PACKAGES
            </h1>
            <p className="text-white/60 m-2">PACKAGES - we list out soon</p>
          </div>
        </div>
        <div className="flex justify-center items-center min-h-20 bg-white">
          <h1>Copyright @ 2026 BuddhaTravel&Tour. All © right reserved</h1>
        </div>
      </div>
    </>
  );
}

export default Footer;
