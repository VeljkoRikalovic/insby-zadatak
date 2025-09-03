import Container from "./Container";

function Blog() {
  return (
    <Container title="Blog">
      <div className="xl:grid grid-cols-2 grid-rows-2 gap-4">
        <div className="flex flex-col gap-8">
          <h3 className="text-[#101828] text-4xl font-semibold mb-12">
            Milestone: 20,000 Pets Treated
          </h3>
          <p className="text-gray-500 opacity-80 border-t-1 pt-8 border-gray-200">
            Eget quis mi enim, leo lacinia pharetra, semper. Eget in volutpat
            mollis at volutpat lectus velit, sed auctor. Porttitor fames arcu
            quis fusce augue enim. Quis at habitant diam at. Suscipit tristique
            risus, at donec. In turpis vel et quam imperdiet. Ipsum molestie
            aliquet sodales id est ac volutpat. Eget quis mi enim, leo lacinia
            pharetra, semper. Eget in volutpat mollis at volutpat lectus velit,
            sed auctor. Porttitor fames arcu quis fusce augue enim. Quis at
            habitant diam at. Suscipit tristique risus, at donec. In turpis vel
            et quam imperdiet. Ipsum molestie aliquet sodales id est ac
            volutpat.{" "}
          </p>
        </div>
        <div className="col-start-1 row-start-2 flex flex-col gap-4 mt-6">
          <h4 className="text-[#101828] text-2xl font-bold mb-8">
            Renewed target
          </h4>
          <p className="text-gray-500 opacity-80">
            Pharetra morbi libero id aliquam elit massa integer tellus. Quis
            felis aliquam ullamcorper porttitor. Pulvinar ullamcorper sit
            dictumst ut eget a, elementum eu. Maecenas est morbi mattis id in
            ac.
          </p>
          <button className="bg-gradient-to-r from-[#101828] to-[#233250] text-white w-36 px-4 md:px-5 py-2 md:py-4 rounded-xl hover:scale-105 transition-all tracking-[0.5px] flex items-center justify-center mt-6">
            Read more
          </button>
        </div>
        <div className="hidden xl:block row-span-2 col-start-2 row-start-1">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/q_JF3cRjgPM"
            title="Labrador Compilation - Cute and Funny #7"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </Container>
  );
}

export default Blog;
