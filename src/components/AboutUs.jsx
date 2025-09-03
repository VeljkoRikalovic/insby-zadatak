import Container from "./Container";

function AboutUs() {
  return (
    <Container title="About Us">
      <div className="flex justify-around items-center gap-8 mb-4">
        <div className="space-y-4 2xl:w-1/3 text-[#101828] text-lg">
          <p>
            At Paws n&rsquo; Play, our journey began with a simple yet profound
            love for animals. Inspired by the unwavering companionship and joy
            they bring to our lives, we embarked on a mission to create a haven
            where pets and their owners alike could experience unparalleled
            happiness and care.
          </p>
          <p>
            Driven by our passion for animal welfare, we hand-select each
            product and service with meticulous attention to quality and
            sustainability. From nutritious food and enriching toys to expert
            grooming and healthcare, every offering is carefully curated to meet
            the unique needs of our beloved furry friends.
          </p>
          <p>
            But our commitment doesn&rsquo;t end there. We&rsquo;re dedicated to
            fostering a community that celebrates the bond between pets and
            their human companions. Through educational resources, supportive
            networks, and memorable experiences, we strive to empower pet owners
            to provide the best possible care for their furry family members.
          </p>
          <p>
            At Paws n&rsquo; Play, customer satisfaction isn&rsquo;t just a goal
            &ndash; it&rsquo;s our guiding principle. We go above and beyond to
            ensure every interaction leaves tails wagging and hearts smiling.
            From the moment you walk through our doors to the services and
            products you take home, our commitment is to make your journey with
            your pet as joyful and rewarding as possible.
          </p>
          <p>
            Join us in our mission to create a world where every pet is
            cherished, every need is met, and every tail wags with happiness.
            Welcome to Paws n&rsquo; Play, where pets are family, and love knows
            no bounds.
          </p>
        </div>
        <div className="hidden relative 2xl:grid grid-cols-1 self-start ">
          <img
            src="/aboutUs/about_us.png"
            alt="Small cat with a cake"
            className="object-cover h-[600px] [-webkit-clip-path:polygon(30%_0%,70%_0%,100%_0%,100%_100%,30%_100%,30%_70%,0%_70%,0_0)]"
            loading="lazy"
            decoding="async"
          />
          <img
            src="/aboutUs/about_us_2.png"
            alt="Small cat with a cake"
            className="absolute top-110 -left-35 rounded-lg object-cover h-[300px]"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </Container>
  );
}

export default AboutUs;
