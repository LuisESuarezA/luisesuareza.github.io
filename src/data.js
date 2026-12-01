// Skills icons - https://icon-sets.iconify.design/
import { Icon } from "@iconify/react";

// Navbar Logo image
import newLogo from "./images/markOfNaga.jpg";

// Projects Images
import Logo from "./images/worldIcon.jpg";
import Logo1 from "./images/gitActions.png";
import LogoDatos from "./images/datos.jpg";
import LogoAi from "./images/matraz.jpg";

// Hero Images
import HeroLight from "./images/cieloRojo.jpg";
import HeroDark from "./images/cieloEstrellado.jpg";

export { HeroLight as Light };
export { HeroDark as Dark };

export const githubUsername = "LuisESuarezA";
export const navLogo = newLogo;
export const Blog = <Icon icon="mdi:linkedin" />;

export const profile = {
  fullName: "Luis Eduardo Suarez Arroyo",
  email: "l.e.suareza@hotmail.com",
  phone: "+52 55 3133 6777",
};

export const skillData = [
  {
    id: 1,
    skill: <Icon icon="teenyicons:python-outline" className="display-4" />,
    name: "Python",
  },
  {
    id: 2,
    skill: <Icon icon="simple-icons:r" className="display-4" />,
    name: "R",
  },
  {
    id: 3,
    skill: <Icon icon="devicon:sqldeveloper" className="display-4" />,
    name: "SQL",
  },
  {
    id: 4,
    skill: <Icon icon="mdi:aws" className="display-4" />,
    name: "AWS",
  },
  {
    id: 5,
    skill: <Icon icon="mdi:docker" className="display-4" />,
    name: "Docker",
  },
  {
    id: 6,
    skill: <Icon icon="simple-icons:mongodb" className="display-4" />,
    name: "MongoDB",
  },
  {
    id: 7,
    skill: <Icon icon="mdi:robot-outline" className="display-4" />,
    name: "ML / LLMs",
  },
  {
    id: 8,
    skill: <Icon icon="mdi:react" className="display-4" />,
    name: "React",
  },
  {
    id: 9,
    skill: <Icon icon="mdi:language-typescript" className="display-4" />,
    name: "TypeScript",
  },
  {
    id: 10,
    skill: <Icon icon="bi:git" className="display-4" />,
    name: "Git",
  },
  {
    id: 11,
    skill: <Icon icon="devicon-plain:bash" className="display-4" />,
    name: "Bash",
  },
  {
    id: 12,
    skill: <Icon icon="mdi:nodejs" className="display-4" />,
    name: "Node.js",
  },
];

export const filteredProjects = [
  "DayTradingBot",
  "IA",
  "proyectoNoSqlo2023",
  "gitActions",
];

export const projectCardImages = [
  {
    name: "DayTradingBot",
    image: LogoDatos,
  },
  {
    name: "IA",
    image: LogoAi,
  },
  {
    name: "proyectoNoSqlo2023",
    image: Logo,
  },
  {
    name: "gitActions",
    image: Logo1,
  },
];

export const formspreeUrl = "https://formspree.io/f/YourEndpoint";
