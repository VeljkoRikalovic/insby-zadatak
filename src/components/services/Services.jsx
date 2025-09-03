import { useState } from "react";
import Container from "../Container";
import ServiceModal from "./ServiceModal";
import { servicesData } from "./ServicesData";

function Services() {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <Container title="Services">
      <div className="grid grid-cols-2 grid-rows-3 xl:grid-cols-3 xl:grid-rows-2 gap-4 w-full h-[850px] lg:h-[600px] xl:h-[700px]">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className={`overflow-hidden rounded-lg bg-gray-100 ${service.gridClass} relative cursor-pointer`}
            onMouseEnter={() => {
              setHoveredService(service);
            }}
            onMouseLeave={() => {
              setHoveredService(null);
            }}
          >
            <img
              src={service.image}
              alt={service.alt}
              className={`w-full h-full object-cover transition-transform duration-300 ${service.imageClass}`}
              loading="lazy"
              decoding="async"
            />

            {hoveredService?.id === service.id ? (
              ""
            ) : (
              <div className="absolute inset-0 bg-black/10 z-10 flex items-center justify-center ">
                <h3 className="text-white text-2xl lg:text-5xl font-bold tracking-[4px] text-center px-4 shadow-2xl">
                  {service.alt}
                </h3>
              </div>
            )}

            {hoveredService?.id === service.id && (
              <ServiceModal service={service} isVisible={true} />
            )}
            {service.alt === "Adoption" && (
              <div className="absolute inset-0 bg-black/30" />
            )}
          </div>
        ))}
      </div>
    </Container>
  );
}

export default Services;
