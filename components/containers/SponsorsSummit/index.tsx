import { GetStaticProps, NextPage } from "next";
import Image from "next/image";
import Link from "next/link";
import Sponsor1 from "../../../public/img/img-sponsor-1-summit.svg";
import Sponsor2 from "../../../public/img/img-sponsor-2-summit.svg";
import Sponsor3 from "../../../public/img/img-sponsor-3-summit.svg";
import { CustomButtonSummit, LayoutSummit } from "../..";
import { Links2024, Links2025 } from "../../../enum";
import Style from "./index.module.css";
import { usePathname } from "next/navigation";

const Sponsors: NextPage<any> = () => {
  const pathname = usePathname();

  const INTERNAL_LINKS_SUMMIT = () => {
    if(pathname === "/" || pathname === "/SpeakersSummit" || pathname === "/AgendaSummit" || pathname === "/SponsorsSummit" || pathname === "/contact"){
      return Links2025
    }else if(pathname === "/2024" || pathname === "/2024/SpeakersSummit" || pathname === "/2024/AgendaSummit" || pathname === "/2024/SponsorsSummit" || pathname === "/2024/contact"){
      return Links2024
    }
  }
  return (
    <LayoutSummit title="Sponsors">
      <div className={Style["container-sponsors-page"]}>
        <div className={Style["content"]}>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>SPONSORS</h1>
            <p className={Style["text"]}>
              Become a sponsor and gain visibility
            </p>
          </div>
          <p className={Style["text-p"]}>
            <Link
              legacyBehavior
              href={INTERNAL_LINKS_SUMMIT().HOME_SUMMIT}
              passHref
            >
              <span>Home </span>
            </Link>
            / Sponsors
          </p>
        </div>
        <div className={Style["round-tube-1"]} />
        <div className={Style["round-tube-2"]} />
      </div>

      <div className={Style["container-two-sponsors-page"]}>
        <div className={Style["content-section-sponsors"]}>
          <p className={Style["title"]}>
            Become a <span>sponsor</span> and <span>gain visibility</span>
          </p>
          <div className={Style["container-sponsors-imgs"]}>
            {/* <Image
              src={Sponsor1}
              alt="test-img"
              className={Style["sponsor-1-img"]}
            />
            <Image
              src={Sponsor2}
              alt="test-img"
              className={Style["sponsor-2-img"]}
            />
            <Image
              src={Sponsor3}
              alt="test-img"
              className={Style["sponsor-3-img"]}
            /> */}
          </div>

          <div className={Style["container-btn"]}>
            <CustomButtonSummit
              text={"BECOME A SPONSOR"}
              size="lg"
              type="primary"
              style={{
                padding: "20px 40px",
                height: "auto",
                background:
                  "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                borderRadius: 0,
                border: 0,
              }}
            />
          </div>
        </div>
      </div>
    </LayoutSummit>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  // const response:any = await getOneParrafEndPoint( CASE_PARRAF["/community"], true);

  return {
    props: {
      // parrafCommunityP: response.data.parraf
    },
  };
};

export default Sponsors;
