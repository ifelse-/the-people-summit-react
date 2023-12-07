import React, { useState, useContext, useEffect } from "react";
import Style from "./index.module.css";

// import { Context } from "../../context";

import Image from "next/image";
import { Carousel, Divider, Modal, Steps, Tabs, Timeline } from "antd";
import type { TabsProps } from "antd";
import { CustomButtonSummit, LayoutSummit } from "../../components";
// images
import IconLogoHacking from "../../public/img/Logo-header.svg";
import IconLogoChangingWork from "../../public/img/Changing Work light.png";
import ImgCard1 from "../../public/img/Global-conference-summit-1.svg";
import ImgCard2 from "../../public/img/Global-conference-summit-2.svg";
import ImgCard3 from "../../public/img/Global-conference-summit-3.svg";
import IconArrowLeft from "../../public/img/fluent_arrow-up-16-filled-left-summit.svg";
import IconArrowRight from "../../public/img/fluent_arrow-up-16-filled-rigth-summit.svg";
import CustomSpeakerSummit from "../../components/antdComponents/CustomSpeakerSummit";
import PopupSpeakerSummit from "../../components/antdComponents/PopupSpeakerSummit";
import Link from "next/link";
import { INTERNAL_LINKS_SUMMIT } from "../../enum";
import { useRouter } from "next/router";

const HomeSummit = () => {
  const [openModal, setOpenModal] = useState(false);
  const router = useRouter();

  // const [openModal, setOpenModal] = useState(false);
  // const [text, setText] = useState([]);
  // const [emailSuscription, setEmailSuscription] = useState("");

  // const { suscriptionSendingBlue, parraf } = useContext(Context);
  // const { parrafPricing } = parraf;

  // useEffect(() => {
  //   if (parrafPricing.id) {
  //     setText(JSON.parse(parrafPricing.text));
  //   }
  // }, [parrafPricing]);

  const onChange = (key: string) => {
    console.log(key);
  };

  const description = "This is a description.";
  const items: TabsProps["items"] = [
    {
      key: "1",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>First Day</h4>
          <div className={Style["container-date"]}>
            <p className={Style["p-date"]}>
              25 <span>March, Monday</span>
            </p>
          </div>
        </div>
      ),
      children: (
        <Timeline
          mode="left"
          style={{ marginTop: "48px", maxWidth: "max-content", paddingLeft: 0 }}
          items={[
            {
              dot: <div className={Style["dot-custom"]}>1</div>,
              label: (
                <p className={Style["date-custom"]}>09:00 AM - 10:00 AM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Registration & Coffee</p>
                  <p className={Style["text-custom"]}>
                    Register your personal data in customer service and take
                    coffee before entering the room
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>2</div>,
              label: (
                <p className={Style["date-custom"]}>10:00 AM - 11:30 AM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>
                    Plan & Conduct User Research
                  </p>
                  <p className={Style["text-custom"]}>
                    Many early researchers are challanged by aspect of the
                    design and implementation of research studies as well the
                    efective dissemination ...
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>3</div>,
              label: (
                <p className={Style["date-custom"]}>11:30 AM - 12:00 PM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Q&A For Speaker</p>
                  <p className={Style["text-custom"]}>
                    Register your personal data in customer service and take
                    food before entering the room
                  </p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>4</div>,
              label: (
                <p className={Style["date-custom"]}>12:00 PM - 13:00 PM</p>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>Launch Break</p>
                </div>
              ),
            },
            {
              dot: <div className={Style["dot-custom"]}>5</div>,
              label: (
                <>
                  <p className={Style["date-custom"]}>11:30 AM - 12:00 PM</p>

                  <Link
                    legacyBehavior
                    href={INTERNAL_LINKS_SUMMIT.AGENDA_SUMMIT}
                    passHref
                  >
                    <p
                      style={{
                        cursor: "pointer",
                        marginTop: "36px",
                        fontSize: "16px",
                        fontWeight: "400",
                        fontFamily: "Plus Jakarta Sans",
                        color: "#fff",
                        marginRight: "34px",
                      }}
                    >
                      See More...
                    </p>
                  </Link>
                </>
              ),
              children: (
                <div className={Style["content-custom"]}>
                  <p className={Style["title-custom"]}>
                    Research For The Right Thing
                  </p>
                  <p className={Style["text-custom"]}>
                    Research encompasses a cariety of investigative methods used
                    to add context and insight to the design process
                  </p>
                </div>
              ),
            },
          ]}
        />
      ),
    },
    {
      key: "2",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>Second Day</h4>
          <div className={Style["container-date"]}>
            <p className={Style["p-date"]}>
              26 <span>March, Tuesday</span>
            </p>
          </div>
        </div>
      ),
      children: "Content of Tab Pane 2",
    },
    {
      key: "3",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>Third Day</h4>
          <div className={Style["container-date"]}>
            <p className={Style["p-date"]}>
              27 <span>March, Wednesday</span>
            </p>
          </div>
        </div>
      ),
      children: "Content of Tab Pane 3",
    },
    {
      key: "4",
      label: (
        <div className={Style["tab-container"]}>
          <h4 className={Style["day"]}>Final Day</h4>
          <div className={Style["container-date"]}>
            <p className={Style["p-date"]}>
              28 <span>March, Wednesday</span>
            </p>
          </div>
        </div>
      ),
      children: "Content of Tab Pane 4",
    },
  ];

  return (
    <LayoutSummit title="Home | The People Summit">
      <div className={Style["container-home-page"]}>
        <div className={Style["content"]}>
          <p className={Style["date"]}>25 - 28 MARCH, 2024</p>
          <div className={Style["container-title-year"]}>
            <h1 className={Style["title"]}>
              <span>THE</span>PEOPLE SUMMIT
            </h1>
            <div className={Style["year"]}>
              20
              <br />
              24
            </div>
          </div>
          <p className={Style["text-p"]}>
            <span>At the intersection</span> of culture, business, and
            technology
          </p>

          <div className={Style["section-btn-logo"]}>
            <CustomButtonSummit
              // className={Style["button-speaker"]}
              text={"PARTICIPATE"}
              size="lg"
              type="primary"
              style={{
                background:
                  "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
              }}
              // onClick={(e:React.MouseEvent<HTMLButtonElement>) => {
              //   setIsLoginBul(true)
              //   handleClick(e)
              // }}
            />
            <div className={Style["container-logo"]}>
              <Image
                src={IconLogoHacking}
                alt="icon-logo"
                className={Style["icon-logo"]}
                // width={81}
                // height={81}
              />
              <p>HACKING HR&#39;S 2024 GLOBAL VIRTUAL CONFERENCE</p>
            </div>
          </div>
        </div>
      </div>

      <div className={Style["container-two-home-page"]}>
        <div className={Style["content-cards"]}>
          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>999+</h5>
              <p>Sessions</p>
            </div>
          </div>

          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>8+</h5>
              <p>
                Powered partners <br /> speakers
              </p>
            </div>
          </div>

          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>40+</h5>
              <p>Participants from different countries</p>
            </div>
          </div>

          <div className={Style["card"]}>
            <div className={Style["content-icon"]} />
            <div className={Style["content-texts"]}>
              <h5>100+</h5>
              <p>
                Sponsor of big <br /> company
              </p>
            </div>
          </div>

          <div className={Style["meliuk-color"]} />
        </div>

        <div className={Style["content-section-one"]}>
          <div className={Style["container-summit"]}>
            <p className={Style["text-summit"]}>SUMMIT</p>
            <h4 className={Style["subtitle"]}>THE PEOPLE SUMMIT</h4>
          </div>
          <p className={Style["paraf"]}>
            This is the largest online HR conference in the world with hundreds
            of speakers, dozens of sessions and thousands of participants.
          </p>
          <CustomButtonSummit
            text={"PARTICIPATE"}
            size="lg"
            type="primary"
            style={{
              background:
                "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
            }}
          />
        </div>

        <div className={Style["content-section-speakers"]}>
          <p className={Style["firt-text"]}>EVENT CONFERENCE SPEAKERS</p>
          <h3 className={Style["subtitle"]}>The Speakers</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world,
            and party together after the event!
          </p>
          <div className={Style["container-speakers-cards"]}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((speaker, index) => {
              return (
                <CustomSpeakerSummit
                  speaker={{}}
                  funModal={setOpenModal}
                  key={index}
                />
              );
            })}

            <div className={Style["container-button-participate"]}>
              <CustomButtonSummit
                // className={Style["button-speaker"]}
                text={"VIEW ALL SPEAKERS"}
                size="lg"
                type="primary"
                style={{
                  background:
                    "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                }}
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  router.push(INTERNAL_LINKS_SUMMIT.SPEAKERS_SUMMIT);
                }}
              />
            </div>
          </div>

          <div className={Style["meliuk-1"]} />
          <div className={Style["meliuk-2"]} />
        </div>

        <div className={Style["content-section-attend"]}>
          <p className={Style["firt-text"]}>TO ATTEND</p>
          <h3 className={Style["subtitle"]}>WHY TO ATTEND</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world,
            and party together after the event!
          </p>
          {/* <Carousel /> */}
          <Carousel
            className={Style["custom-carousel-desktop"]}
            dots={false}
            nextArrow={
              <Image
                src={IconArrowRight}
                alt="icon-right"
                className={Style["icon-right"]}
              />
            }
            prevArrow={
              <Image
                src={IconArrowLeft}
                alt="icon-left"
                className={Style["icon-left"]}
              />
            }
            arrows={true}
          >
            <div className={Style["container-card"]}>
              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
                {/* <div className={Style["btn-back"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
            <div className={Style["container-card"]}>
              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
                {/* <div className={Style["btn-back"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>

            <div className={Style["container-card"]}>
              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
                {/* <div className={Style["btn-back"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div>

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
                {/* <div className={Style["btn-next"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
          </Carousel>

          <Carousel
            className={Style["custom-carousel-mobile"]}
            dots={false}
            nextArrow={
              <Image
                src={IconArrowRight}
                alt="icon-right"
                className={Style["icon-right"]}
              />
            }
            prevArrow={
              <Image
                src={IconArrowLeft}
                alt="icon-left"
                className={Style["icon-left"]}
              />
            }
            arrows={true}
          >
            <div className={Style["container-card"]}>
              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
                {/* <div className={Style["btn-back"]}>
                  <div className={Style["icon"]}></div>
                </div> */}
              </div>

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div> */}

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
 
                <div className={Style["Ellipse"]}></div>
              </div> */}
            </div>
            <div className={Style["container-card"]}>
              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>
              </div> */}

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div>

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>
                <div className={Style["Ellipse"]}></div>
              </div> */}
            </div>

            <div className={Style["container-card"]}>
              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard1} alt="test" />
                  <div className={Style["label"]}>
                    <p>NETWORKING</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We built in the agenda of the conference numerous
                    opportunities for you to connect with HR leaders and
                    professionals from all over the world and expand your
                    network!
                  </p>
                </div>

              </div> */}

              {/* <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image
                    src={ImgCard2}
                    alt="test"
                    style={{ borderRadius: "20px" }}
                  />
                  <div className={Style["label"]}>
                    <p>THOUGHT LEADERSHIP</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    We are bringing the most talented, world-class global
                    leaders to share their ideas, insights, stories, data,
                    experiences with you. We have more than 500 global
                    influencers coming to speak at the conference!
                  </p>
                </div>
              </div> */}

              <div className={Style["card"]}>
                <div className={Style["part-top"]}>
                  <Image src={ImgCard3} alt="test" />
                  <div className={Style["label"]}>
                    <p>Learning</p>
                  </div>
                </div>
                <div className={Style["part-bottom"]}>
                  <p>
                    You will walk away with information, knowledge and ideas
                    that will be critical for your work in HR. This conference
                    is, after all, a remarkable learning experience with more
                    than 100 sessions!
                  </p>
                </div>

                <div className={Style["Ellipse"]}></div>
              </div>
            </div>
          </Carousel>
          {/* <div className={Style["container-card"]}>
            <div className={Style["card"]}>
              <div className={Style["part-top"]}>
                <Image src={ImgCard1} alt="test" />
                <div className={Style["label"]}>
                  <p>NETWORKING</p>
                </div>
              </div>
              <div className={Style["part-bottom"]}>
                <p>
                  We built in the agenda of the conference numerous
                  opportunities for you to connect with HR leaders and
                  professionals from all over the world and expand your network!
                </p>
              </div>
              <div className={Style["btn-back"]}>
                <div className={Style["icon"]}></div>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["part-top"]}>
                <Image
                  src={ImgCard2}
                  alt="test"
                  style={{ borderRadius: "20px" }}
                />
                <div className={Style["label"]}>
                  <p>THOUGHT LEADERSHIP</p>
                </div>
              </div>
              <div className={Style["part-bottom"]}>
                <p>
                  We are bringing the most talented, world-class global leaders
                  to share their ideas, insights, stories, data, experiences
                  with you. We have more than 500 global influencers coming to
                  speak at the conference! 
                </p>
              </div>
            </div>


            <div className={Style["card"]}>
              <div className={Style["part-top"]}>
                <Image src={ImgCard3} alt="test" />
                <div className={Style["label"]}>
                  <p>Learning</p>
                </div>
              </div>
              <div className={Style["part-bottom"]}>
                <p>
                  You will walk away with information, knowledge and ideas that
                  will be critical for your work in HR. This conference is,
                  after all, a remarkable learning experience with more than 100
                  sessions!
                </p>
              </div>
              <div className={Style["btn-next"]}>
                <div className={Style["icon"]}></div>
                
              </div>
              <div className={Style["Ellipse"]}></div>
            </div>
          </div> */}
          <div className={Style["btn-participate"]}>
            <CustomButtonSummit
              text={"PARTICIPATE"}
              size="lg"
              type="primary"
              style={{
                background:
                  "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
              }}
            />
          </div>
          <div className={Style["meliuk-1"]} />
        </div>

        <div className={Style["content-section-schedule"]}>
          <div className={Style["container-schedule"]}>
            <div className={Style["content-left"]}>
              <p className={Style["firt-text"]}>SCHEDULE</p>
              <h3 className={Style["subtitle"]}>SCHEDULE AND AGENDA</h3>
              <p className={Style["second-text"]}>
                A representation of the event planning of Design Conference
              </p>
              <CustomButtonSummit
                text={"VIEW ALL SCHEDULED"}
                size="lg"
                type="primary"
                style={{
                  background:
                    "linear-gradient(277deg, #C30632 -19.62%, #300F94 104.73%)",
                }}
              />
            </div>
            <div className={Style["content-right"]}>
              <Tabs
                defaultActiveKey="1"
                items={items}
                onChange={onChange}
                style={{ overflow: "auto" }}
              />
            </div>
          </div>
        </div>

        <div className={Style["content-section-conferences"]}>
          <p className={Style["firt-text"]}>Conferences</p>
          <h3 className={Style["subtitle"]}>CONFERENCE ORGANIZERS</h3>
          <p className={Style["second-text"]}>
            8+ inspiring talks, meet the best product people around the world,
            and party together after the event!
          </p>

          <div className={Style["container-card"]}>
            <a
              href="https://www.hackinghrlab.io"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconLogoHacking}
                // width={170}
                // height={170}
                alt="img-hacking-hr"
                className={Style["img-hacking-hr"]}
              />
            </a>
            <a
              href="https://www.changingwork.org/"
              target="_blank"
              rel="noreferrer"
            >
              <Image
                src={IconLogoChangingWork}
                // width={410}
                // height={200}
                alt="img-changing-work"
                className={Style["img-changing-work"]}
              />
            </a>
            {/* <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2021</p>
                <p>HR Innovation and Future of Work</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2022</p>
                <p>HR Innovation and Future of Work</p>
              </div>
            </div>

            <div className={Style["card"]}>
              <div className={Style["footer-card"]}>
                <p>2023</p>
                <p>Forward</p>
              </div>
            </div> */}
          </div>

          <div className={Style["meliuk-1"]} />
          <div className={Style["meliuk-2"]} />
        </div>
      </div>
      <PopupSpeakerSummit
        updatedEvent={{}}
        open={openModal}
        funModal={setOpenModal}
        speaker={{}}
      />
    </LayoutSummit>
  );
};

export default HomeSummit;
