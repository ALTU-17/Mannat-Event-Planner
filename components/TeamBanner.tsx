import Image from "next/image";

export default function TeamBanner() {
  return (
    <section id="team" className="team-banner" aria-labelledby="team-banner-title">
      <div className="team-banner__card">
        <figure className="team-banner__photo">
          <Image
            src="/images/our-team.webp"
            alt="The Mannat Event & Catering team in black uniforms and caps, standing with the Mannat sign at a function"
            width={2055}
            height={822}
            sizes="(max-width: 900px) 100vw, 1000px"
            className="team-banner__img"
          />
        </figure>

        <div className="team-banner__bar">
          <div className="container team-banner__bar-inner">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__dot" />
                <span>Our team</span>
              </p>
              <h2 id="team-banner-title" className="team-banner__title">
                Our team, <em>ready to serve.</em>
              </h2>
            </div>
            <p className="team-banner__text">
              A trained, uniformed team that sets every table, serves every guest and keeps your
              function moving on time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
