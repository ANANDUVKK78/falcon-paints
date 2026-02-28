// const About = () => {
//   return (
//     <section id="about" className="py-24 px-10 text-center bg-gray-900">
//       <h3 className="text-4xl font-bold text-falconGold mb-6">
//         About Falcon
//       </h3>

//       <p className="max-w-3xl mx-auto text-lg text-gray-300">
//         Falcon is a trusted auto paint distribution unit delivering
//         high-performance coatings designed for durability, vibrant finish,
//         and long-lasting protection. We supply premium automotive solutions
//         to workshops and dealers.
//       </p>
//     </section>
//   );
// };

// export default About;

import './About.css'

const About = () => {
  return (
    <section id="about" className="about-section">
      <h3 className="about-title">
        About Falcon
      </h3>

      <p className="about-text">
        Falcon is a trusted auto paint distribution unit delivering
        high-performance coatings designed for durability, vibrant finish,
        and long-lasting protection. We supply premium automotive solutions
        to workshops and dealers.
      </p>
    </section>
  );
};

export default About;
