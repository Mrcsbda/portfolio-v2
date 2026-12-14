// TRANSLATION
import { useTranslation } from "react-i18next";
//ICONS
import { IconArrowUpRight, IconCode } from "@tabler/icons-react";
//COMPONENTS
import { AppBtnContained, AppText } from "@app/components";
//CSS
import "./ProjectInfo.css";

interface IData {
  project: string;
  demo?: string;
  code?: string;
  image?: string;
  screens?: string[];
  subtitleKey: string;
  descriptionKey: string;
  number: string;
  technologies: string[];
}

interface IProjectsInfoProps {
  data: IData;
}

export const ProjectsInfo = ({ data }: IProjectsInfoProps) => {
  const { t } = useTranslation("projects");

  return (
    <div className="project-info">
      {data.screens ? (
        <div className="project-info__screens">
          {data.screens.map((screen, index) => (
            <img
              key={screen}
              src={screen}
              alt={`${data.project} ${index + 1}`}
              loading="lazy"
              className="project-info__screen"
            />
          ))}
        </div>
      ) : (
        <img
          src={data.image}
          alt={data.project}
          className="project-info__image"
        />
      )}
      <div className="project-info__content">
        <AppText
          tag="h3"
          type={"project-number"}
          children={t(data.number)}
          className="project-info__number"
        />
        <div className="project-info__technologies-container">
          {data.technologies.map((tech, index) => (
            <AppText
              key={index}
              tag="span"
              type={"project-chip"}
              children={tech}
              className="project-info__technology"
            />
          ))}
        </div>

        <AppText
          tag="h3"
          type={"project-title"}
          children={t(data.project)}
          className="project-info__title"
        />
        <AppText
          tag="h3"
          type={"rol-company"}
          children={t(data.subtitleKey)}
          className="project-info__subtitle"
        />
        <AppText
          tag="h3"
          type={"description"}
          children={t(data.descriptionKey)}
        />
        {(data.demo || data.code) && (
          <div className="project-info__links">
            {data.demo && (
              <AppBtnContained
                onClick={() => window.open(data.demo, "_blank", "noopener")}
                text={t("DEMO")}
                icon={<IconArrowUpRight stroke={2} size={16} />}
              />
            )}
            {data.code && (
              <AppBtnContained
                onClick={() => window.open(data.code, "_blank", "noopener")}
                text={t("CODE")}
                icon={<IconCode stroke={2} size={16} />}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
