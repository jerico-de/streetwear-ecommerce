import { BRAND } from '../data/index.jsx';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero */}
      <div className="about-hero">
        <img
          src="https://scontent.fmnl13-2.fna.fbcdn.net/v/t51.82787-15/615482878_18547669318063688_9159595358980811098_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=13d280&_nc_ohc=AW9CvI_PwLkQ7kNvwH6_UaS&_nc_oc=AdoPgcftzxSz2zenP0ZAZB3KHxu7G04oDFcPPGK5wKG_s3fWOT0M_WBadbcm9CQdv_Q&_nc_zt=23&_nc_ht=scontent.fmnl13-2.fna&_nc_gid=cJvjHCAr4iCE-IiyccBxdw&_nc_ss=7a30f&oh=00_Afw8EipzjRgk6dykzsfl7TIq-dEnemDnbKs6NJ5gffwhzA&oe=69CA842B"
          alt="About"
          className="about-hero__img"
        />
        <div className="about-hero__overlay" />
        <div className="about-hero__content">
          <p className="about-hero__eyebrow">Est. 2020 — Manila</p>
          <h1 className="about-hero__title">The Story<br />behind</h1>
        </div>
      </div>

      {/* Story */}
      <section className="about-story container">
        <div className="about-story__text">
          <h2 className="about-story__heading">Our Story</h2>
          <p>
            MN+LA (Manila Meets Los Angeles) is a Filipino streetwear brand 
            founded by Franc Mendoza, blending Manila's street culture with Los 
            Angeles' edgy urban vibe. Focused on quality and comfortable, graphic-driven 
            streetwear, the brand has grown into a successful, high-quality local line with 
            physical branches and a strong online presence.
          </p>
          <p>
            Focused on quality and comfortable, graphic-driven 
            streetwear, the brand has grown into a successful, high-quality local line with 
            physical branches and a strong online presence.
          </p>
          <p>
            Every drop is limited. Every garment is made locally. We don't
            restock. We don't chase trends. We build things meant to last.
          </p>
        </div>

        <div className="about-story__image">
          <img
            src="https://scontent.fmnl13-4.fna.fbcdn.net/v/t51.82787-15/574789036_18536674165063688_7492216917721337933_n.jpg?stp=dst-jpegr_tt6&_nc_cat=107&ccb=1-7&_nc_sid=13d280&_nc_ohc=g4YS_s9NJcoQ7kNvwEtEWaW&_nc_oc=Adq8m3y_PzzanOFpadKVeBK0oGOtnKuGWarczEq0gqsDFP2085ulb1A0WVvEmEQlkIM&_nc_zt=23&se=-1&_nc_ht=scontent.fmnl13-4.fna&_nc_gid=Y0otaFnpcw83-kK01PrjCw&_nc_ss=7a30f&oh=00_AfzqNg9_i_7utX-Do5GRKDTcC4oeXDhwuAyIFSMPWWMTeA&oe=69CA9B40"
            alt="Studio"
          />
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="container">
          <h2 className="about-values__title">What We Stand For</h2>
          <div className="about-values__grid">
            {[
              {
                num: '01',
                title: 'Quality Without Compromise',
                body: 'We use 280–360gsm fabrics across all our garments. If it doesn\'t feel substantial, we don\'t release it.',
              },
              {
                num: '02',
                title: 'Local Production',
                body: 'Made in Manila, by Manileños. Our supply chain starts and ends in the Philippines.',
              },
              {
                num: '03',
                title: 'Limited by Design',
                body: 'We cap every run deliberately. Scarcity is a by-product of care, not a marketing strategy.',
              },
              {
                num: '04',
                title: 'Dark Aesthetic',
                body: 'Industrial, raw, and refined. We occupy the space where brutalism meets tailoring.',
              },
            ].map((v) => (
              <div key={v.num} className="about-value">
                <span className="about-value__num">{v.num}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <section className="about-contact container">
        <div className="about-contact-container">
        <h2>Get In Touch</h2>
        <p>
          For wholesale inquiries, press, or general questions —<br />
          reach us at <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </p>
        <p className="about-contact__ig">Instagram: {BRAND.instagram}</p>
        </div>
      </section>
    </main>
  );
}
