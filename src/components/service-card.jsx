import React from "react";
import { useTranslation } from "react-i18next";
import Carousel from "./Carousel";
import "./Service-card.css";


export default function ServiceCard({ title, description, images, folder }) {
    
    return (
        <section className="service-card">
            <h2>{title}</h2>
            <p>{description}</p>

            <Carousel images={images} folder={folder}/>
        </section>
    )
}