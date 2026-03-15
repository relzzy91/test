const AboutSection = () => {
  return (
    <section id="about" className="bg-muted/30 py-16 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Multi Serve 360
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="space-y-6 text-foreground/80 leading-relaxed text-justify">
          <p>
            Once, shopping meant running from place to place, picking up
            essentials from different stores. Then supermarkets brought
            everything under one roof, making life easier. Now, e-commerce lets
            us order everything with a single click and have it delivered, right
            to our doorstep ultimate convenience and time saved.
          </p>

          <p>
            Just like shopping evolved, starting and managing a business is
            changing, too. Earlier, entrepreneurs managed a maze of vendors for
            accounting, legal help, marketing, registrations, and tech
            support costing precious time and energy. Multi Serve 360 was born
            to revolutionize this journey, connecting all the critical services
            you need under one roof, making your business experience as smooth
            and seamless as today’s online shopping.
          </p>
          <p className="font-semibold text-foreground italic">
            Forget the fuss of juggling countless minor details in your
            entrepreneurial journey. As a business owner, your energy and time
            should be invested in growing, innovating, and building something
            extraordinary not lost in the clutter of everyday tasks.
          </p>

          <p>
            <span className="font-bold text-foreground">
              Focus on your vision. Leave the fuss to us.
            </span>{" "}
            We handle the nitty gritty, freeing you to give your best to what
            truly matters driving your business forward. Never waste another
            minute on chores that distract you from real progress. With Multi
            Serve 360, you reclaim your time, maximize your potential, and let
            us cover everything else.
          </p>

          <p className="text-lg font-semibold text-primary mt-8">
            Choose Multi Serve 360: Because your business deserves your best,
            not your busyness.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
