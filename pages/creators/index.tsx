import React, {useContext} from "react";

import { ChannelCard, Layout } from "../../components";

import Style from "./index.module.css";

import { Context } from '../../context';

const CreatorsPague = () => {

  const { channel } = useContext( Context );

  const { allChannels } = channel

  const orderChannels = (allChannels:any) => {

    const arrayOrderTime = allChannels.sort((a:any, b:any) => {

      let aList = (a?.podcast + a?.blogsPostByChannel + a?.channelEvents + a?.librariesResources + a?.librariesVideos)
      let bList = (b?.podcast + b?.blogsPostByChannel + b?.channelEvents + b?.librariesResources + b?.librariesVideos)

      return bList - aList

    })

    return arrayOrderTime

  }

  return (
    <Layout title='Creators | Hacking HR LAB'>
      <div className={Style["channels-page2"]}>
        <div className={Style["channels-page__container"]}>
          <div className={Style["search-results-container"]}>
            <div className={Style["container-father"]}>
              <div className={Style["channels-list"]}>
                {orderChannels(allChannels || []).map((chnl:any) => {

                  return (
                    <ChannelCard
                      key={chnl.id}
                      title={chnl.name}
                      description={chnl.description}
                      image={chnl.image}
                    />
                  );

                })}
              </div>
            </div>
            <div className={Style["container-space"]}></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreatorsPague;
