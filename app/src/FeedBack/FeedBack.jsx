import { Localized } from "../i18n/Language";
import FeedbackList from "./FeedbackList";
import { useEffect, useState } from "react";
import { requireSupabase } from "../lib/supabase";
import FeedbackForm from "./FeedbackForm";

const FeedBack = () => {
  const [items,setItems]=useState(null);
  useEffect(()=>{let cancelled=false;async function load(){try{const {data,error}=await requireSupabase().rpc("list_approved_feedback");if(error) throw error;if(!cancelled)setItems(data||[])}catch(error){console.warn("Feedback unavailable",error?.code||"unconfigured");}}load();return()=>{cancelled=true}},[]);
  if (items === null) return null;
  return (
    <Localized as="section"
      className="
        w-full
        bg-[var(--color-bg)]
        px-6 py-24
        md:px-12
      "
    >
      <Localized as="div" className="mx-auto max-w-7xl">
        <Localized as="div" className="mb-14 text-center">
          <Localized as="p"
            className="
              mb-4 text-sm uppercase
              tracking-[0.3em]
              text-[var(--color-accent)]
            "
          >
            Feedback
          </Localized>

          <Localized as="h2"
            className="
              mb-4 text-4xl font-extrabold
              text-[var(--color-accent)]
              md:text-5xl
            "
          >
            Comparte tu experiencia
          </Localized>

          <Localized as="p"
            className="
              mx-auto max-w-2xl
              text-base leading-relaxed
              text-[var(--color-text-muted)]
              md:text-lg
            "
          >
            Nos encanta escuchar a quienes confían en nuestros servicios.
            Comparte tu experiencia y ayúdanos a seguir mejorando.
          </Localized>
        </Localized>

        <Localized as="div"
          className="
            grid grid-cols-1 gap-10
            items-start
            lg:grid-cols-2
          "
        >
          {items.length>0&&<FeedbackList items={items}/>}
          <FeedbackForm />
        </Localized>
      </Localized>
    </Localized>
  );
};

export default FeedBack;
