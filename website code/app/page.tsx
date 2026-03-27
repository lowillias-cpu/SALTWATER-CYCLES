import Image from "next/image";

const gallery = [
  { src: "/image0.jpeg", alt: "Schiller bikes alongside a yacht" },
  { src: "/image1.jpeg", alt: "Group enjoying Schiller bikes on blue water" },
  { src: "/image2.jpeg", alt: "Athlete riding a Schiller water bike" },
  { src: "/image3.jpeg", alt: "Group water bike ride in a marina" },
  { src: "/image4.jpeg", alt: "Schiller bike in open water" },
  { src: "/image5.jpeg", alt: "Saltwater Cycles logo" },
];

const features = [
  "Stable and beginner-friendly",
  "Comfortable elevated riding position",
  "No paddling and no getting soaked",
  "Designed for sightseeing, fitness, and special occasions",
];

const routes = [
  "Dock 8, Rainbow Harbor launch",
  "Aquarium of the Pacific views",
  "Shoreline Village waterfront loop",
  "Queen Mary signature route",
  "Sunset rides and private group experiences",
];

export default function Page() {
  return (
    <main className="page">
      <header className="header">
        <div className="container hero">
          <section>
            <div className="badge">Pedal the Port • Long Beach Waterfront Experiences</div>
            <Image src="/logo.png" alt="Saltwater Cycles logo" width={120} height={120} className="logo" />
            <h1>Schiller water bike rides in the heart of Rainbow Harbor.</h1>
            <p className="lead">
              Saltwater Cycles delivers a premium, stable, beginner-friendly water biking experience from Dock 8 in Long Beach.
              Cruise the harbor, ride past iconic waterfront landmarks, and choose a one-hour or two-hour Schiller session built
              for sightseeing, fitness, and fun.
            </p>
            <div className="actions">
              <a href="#pricing" className="btn primary">Book a Ride</a>
              <a href="#experience" className="btn secondary">Explore the Experience</a>
            </div>
          </section>

          <section className="hero-grid">
            <Image src="/image0.jpeg" alt="Water bikes by yacht" width={600} height={600} />
            <Image src="/image1.jpeg" alt="People on Schiller bikes" width={600} height={600} className="offset" />
            <Image src="/image3.jpeg" alt="Marina group ride" width={600} height={600} />
            <Image src="/image4.jpeg" alt="Open water ride" width={600} height={600} className="offset" />
          </section>
        </div>
      </header>

      <div className="container">
        <section id="experience" className="section grid-two">
          <div className="card">
            <div className="kicker">The Experience</div>
            <h2>Premium harbor rides built around comfort, views, and simplicity.</h2>
            <p>
              Our Schiller bikes are designed for guests who want a unique way to experience the waterfront without the learning curve
              of paddle sports. They are smooth, stable, and easy to ride, making them ideal for first-timers, couples, groups,
              and scenic waterfront adventures.
            </p>
            <div className="feature-grid">
              {features.map((item) => (
                <div key={item} className="mini-card">{item}</div>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="kicker">Signature Routes</div>
            <h2>What guests can explore</h2>
            <div className="route-list">
              {routes.map((item) => (
                <div key={item} className="route-item">{item}</div>
              ))}
            </div>
            <p>
              Route availability, timing, and operating zones may vary based on harbor conditions, weather, and supervised operating procedures.
            </p>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="section-head">
            <div className="kicker">Choose Your Ride</div>
            <h2>Schiller Bike Pricing</h2>
            <p className="lead" style={{maxWidth: "760px"}}>
              Premium pricing structure for Schiller bikes, with separate rates for youth/senior guests and adults.
            </p>
          </div>

          <div className="pricing-layout">
            <div className="pricing-card">
              <div className="pricing-top">
                <div>
                  <div className="kicker" style={{color:"#fdba74"}}>The Stylish One</div>
                  <h2 style={{marginTop: 6}}>Schiller Bikes</h2>
                </div>
                <div className="pill">Minimum height: 5'2"</div>
              </div>

              <p>
                Enjoy a fun, safe, and memorable way to explore the waterfront. Schiller bikes combine sleek design with extra
                comfort and stability, giving riders a premium harbor experience without paddling and without needing special gear.
              </p>

              <div className="rate-grid">
                <div className="rate-box">
                  <h4>Youth (-18) & 55+</h4>
                  <div className="rate-row"><span>1 Hour</span><strong>$54</strong></div>
                  <div className="rate-row"><span>2 Hours</span><strong>$75</strong></div>
                  <div className="note">Plus applicable taxes</div>
                </div>

                <div className="rate-box">
                  <h4>Adults</h4>
                  <div className="rate-row"><span>1 Hour</span><strong>$59</strong></div>
                  <div className="rate-row"><span>2 Hours</span><strong>$89</strong></div>
                  <div className="note">Plus applicable taxes</div>
                </div>
              </div>

              <div className="actions">
                <a href="#contact" className="btn primary">Reserve Your Ride</a>
                <a href="#gallery" className="btn secondary">View Gallery</a>
              </div>
            </div>

            <div className="card">
              <Image src="/image2.jpeg" alt="Athlete riding a Schiller bike" width={800} height={600} style={{borderRadius: "28px", width: "100%", height: "288px", objectFit: "cover"}} />
              <div style={{display:"grid", gap:"16px", gridTemplateColumns:"1fr 1fr", marginTop:"16px"}}>
                <Image src="/image3.jpeg" alt="Group riding water bikes" width={600} height={400} style={{borderRadius: "28px", width: "100%", height: "192px", objectFit: "cover"}} />
                <Image src="/image4.jpeg" alt="Water bikes on open water" width={600} height={400} style={{borderRadius: "28px", width: "100%", height: "192px", objectFit: "cover"}} />
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section">
          <div className="section-head">
            <div className="kicker">Gallery</div>
            <h2>See the ride before you book it.</h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((image) => (
              <Image key={image.src} src={image.src} alt={image.alt} width={700} height={500} style={{height:"280px", objectFit:"cover"}} />
            ))}
          </div>
        </section>

        <section className="section info-grid">
          <div className="card">
            <h3>What to Expect</h3>
            <p>Friendly check-in, a short on-dock orientation, and an easy launch into one of Long Beach’s most scenic waterfront settings.</p>
          </div>
          <div className="card">
            <h3>Who It’s For</h3>
            <p>Great for couples, visitors, locals, first-timers, fitness-minded riders, and anyone looking for a waterfront experience with style.</p>
          </div>
          <div className="card">
            <h3>Where We Ride</h3>
            <p>Rainbow Harbor routes may include Dock 8, the Aquarium of the Pacific corridor, Shoreline Village, and signature views of the Queen Mary.</p>
          </div>
        </section>
      </div>

      <footer id="contact" className="footer">
        <div className="container footer-grid">
          <section>
            <Image src="/logo.png" alt="Saltwater Cycles logo" width={96} height={96} className="small-logo" />
            <h2 style={{fontSize:"2rem", marginTop:"16px"}}>Saltwater Cycles</h2>
            <p className="lead" style={{maxWidth:"580px"}}>
              Premium Schiller bike rides from Dock 8 in Rainbow Harbor. Waterfront sightseeing, signature harbor routes,
              and premium photo-ready experiences in Long Beach.
            </p>
          </section>

          <section className="contact-grid">
            <div className="card">
              <h3>Booking Info</h3>
              <p>Rainbow Harbor, Long Beach, CA</p>
              <p>Hours: Daily rides by reservation</p>
              <p>Email: hello@saltwatercycles.com</p>
              <p>Phone: (555) 555-0128</p>
            </div>
            <div className="card" style={{borderColor:"rgba(251,146,60,0.22)", background:"rgba(249,115,22,0.10)"}}>
              <h3>Ready to Ride?</h3>
              <p>Reserve your Schiller session and experience the harbor in a way that feels equal parts sightseeing, fitness, and coastal luxury.</p>
              <a href="#pricing" className="btn primary">View Pricing</a>
            </div>
          </section>
        </div>
      </footer>
    </main>
  );
}
