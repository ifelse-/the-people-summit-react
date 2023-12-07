import { useState } from "react";

import { Pagination } from "antd";

import MemberSpeakers from "./MemberSpeakers";
import Style from "./index.module.css"

const CouncilMembers = ({council}) => {

  const [currentPage, setCurrentPage] = useState(1)

  const orderInformation = (data) => {
    let num = 0
    let arrayDistribution = [[]]

    data?.map((data2, index) => {
      if (num !== Math.floor(index / 16)) {
        arrayDistribution[Math.floor(index / 16)] = []
        num++
      }
      arrayDistribution[Math.floor(index / 16)].push(data2)

      return true
    })

    return arrayDistribution
  }

  const filterPageSituation = (data) => {
    return data.filter((_,index) => index+1 === currentPage)
  }

  const containersCouncilMembers = filterPageSituation(orderInformation(council))?.map((data, index) => {
    return (
      <div key={index}>
        <div className={Style["container-experts-carousel"]}>
          {data?.map((user) => {
            return (
              <MemberSpeakers
                key={user?.id}
                usersPanel={user}
              />
            )
          })}
        </div>
      </div>
    )

  })

  return (<>
    {containersCouncilMembers}
    <div className={Style["container-pagination-experts-council"]}>
      <Pagination
        defaultCurrent={1}
        showSizeChanger={false}
        total={Number(orderInformation(council).length > 0 ? orderInformation(council).length : orderInformation(council).length + 1) * 10}
        onChange={(value) => {
          setCurrentPage(value)
        }}
      />
    </div>
  </>)
}

export default CouncilMembers;
