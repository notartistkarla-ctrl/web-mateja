import Banner from "../components/Banner";
import ServiceCard from "../components/service-card";
import { useTranslation } from "react-i18next";
import "./Home.css";

export default function Home() {
  const { t } = useTranslation();

  const services = t("services.items", { returnObjects: true }) || [];


  return (
    <main>
      <Banner />
      <section className="services">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          description={service.description}
          folder={service.folder}
          images={service.images || []}
        />
      ))}
    </section>
    </main>
  );
}
