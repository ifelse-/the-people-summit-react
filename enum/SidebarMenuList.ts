import INTERNAL_LINKS from "./InternalLinks";

// import IconHome from "../public/img/icon-home.svg";
import IconLibrary from "../public/img/icon-library.svg";
import IconMicrophone from "../public/img/microphone.svg";
// import IconMentoring from "../public/img/icon-mentoring.svg";
// import IconCalendar from "../public/img/icon-calendar.svg";
// import IconMedal from "../public/img/icon-medal.svg";
import IconReader from "../public/img/icon-reader.svg";
import IconStar from "../public/img/icon-star.svg";
// import IconJourney from "../public/img/icon-learning-journey.svg";
import IconBookmark from "../public/img/icon-bookmark.svg";
import IconHeadsetOutline from "../public/img/icon-headset-outline.svg";
// import IconStoreFrontOutline from "../public/img/icon-storefront-outline.svg";
import IconConferenceVideo from "../public/img/icon-sidebar-video.svg";
import IconTvOutline from "../public/img/icon-tv-outline.svg";
// import IconGlobal from "../public/img/icon-global.svg";
import IconFlask from "../public/img/icon-flask-outline.svg";
// import IconBriefcase from "../public/img/icon-briefcase-outline.svg";
// import IconGlobal from "../public/img/icon-global.svg";
// import iconBonfire from "../public/img/icon-bonfire.svg";
import gradIcon from '../public/img/grad.svg'
import mentorinIcon from '../public/img/mentoring-svg.svg'
// import iconSchool from "../public/img/icon-school.svg";

export default {
  TOP_MENUS: [
    {
      label: "Home",
      icon: '',
      //IconHome
      case: "sub",
      url: INTERNAL_LINKS.LANDING_PAGUE,
    },
    {
      label: "Events",
      icon: '',
      //IconCalendar
      case: "sub",
      url: INTERNAL_LINKS.EVENTS,
    },
    {
      label: "Learning Content",
      icon: '',
      case:'sub',
      url: '#',
      height: '268px',
      sons: [
        {
          label: "My Learning",
          icon: gradIcon,
          case: "normal",
          url: INTERNAL_LINKS.MY_LEARNINGS,
        },
        {
          label: "Conference Library",
          icon: IconConferenceVideo,
          case: "normal",
          url: INTERNAL_LINKS.CONFERENCE_LIBRARY,
        },
        {
          label: "Live Chats",
          icon: IconMicrophone,
          case: "normal",
          url: INTERNAL_LINKS.LIVE_CHAT,
        },
        {
          label: "Learning Library",
          icon: IconLibrary,
          case: "normal",
          url: INTERNAL_LINKS.LEARNING_LIBRARY,
        },
        {
          label: "Blogs",
          icon: IconReader,
          case: "normal",
          url: INTERNAL_LINKS.BLOGS_PAGUE,
        },
        {
          label: "ProjectX",
          icon: IconFlask,
          case: "normal",
          url: INTERNAL_LINKS.PROJECTX,
        },
        {
          label: "Podcast",
          icon: IconHeadsetOutline,
          case: "normal",
          url: INTERNAL_LINKS.PODCAST,
        },
      ]
    },
    {
      label: "Community",
      icon: '',
      case:'sub',
      url: '#',
      height: '76px',
      sons: [
        {
          label: "Channels",
          icon: IconTvOutline,
          case: "normal",
          url: INTERNAL_LINKS.CHANNELS,
        },
        {
          label: "Mentoring",
          icon: mentorinIcon,
          case: 'normal',
          url: INTERNAL_LINKS.MENTORING,
        },
      ]
    },
  ],
  BOTTOM_MENUS: [
    {
      label: "Favorites",
      icon: IconStar,
      case: "normal",
      url: INTERNAL_LINKS.FAVORITES,
    },
    {
      label: "Read later",
      icon: IconBookmark,
      case: "normal",
      url: INTERNAL_LINKS.READ_LATER,
    },
  ],
};

// {
//   label: "Talent Marketplace",
//   icon: IconBriefcase,
//   url: INTERNAL_LINKS.TALENT_MARKETPLACE,
// },
// {
//   label: "Global Conference",
//   icon: IconGlobal,
//   url: INTERNAL_LINKS.GLOBAL_CONFERENCE,
// },
// {
//   label: "Simulation Sprints",
//   icon: iconSchool,
//   url: INTERNAL_LINKS.SIMULATION_SPRINTS,
// },
// {
//   label: "Bonfires",
//   icon: iconBonfire,
//   url: INTERNAL_LINKS.BONFIRES,
// },
// {
//   label: "Classes",
//   icon: IconMedal,
//   url: INTERNAL_LINKS.CLASSES,
// },
// {
//   label: "Learning Journeys",
//   icon: IconJourney,
//   url: INTERNAL_LINKS.JOURNEY,
// },
// {
//   label: "HR Marketplace",
//   icon: IconStoreFrontOutline,
//   url: INTERNAL_LINKS.MARKETPLACE,
// },