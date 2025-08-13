import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { get } from '../../../utils/httpMethod';
import { Descriptions } from 'antd';

const baseURL = import.meta.env.VITE_BASE_URL


const CarDetails = () => {
  const {id} = useParams();

  const [carDetail, setCarDetail] = useState([]);
  const [loading, setLoading] = useState(false)
  useEffect(() =>{
    getCarDetail()
  },[])

  const getCarDetail = async() =>{
    setLoading(true)
    const url = `${baseURL}/cars/${id}`
    try {
      const response = await get(url)
      if (response.success) {
        setCarDetail(response.data)
      }
    } catch (error) {
      console.log(error,'<<ERROR');
      
    }finally{
      setLoading(false)
    }
  } 

  
  return (
    <div>
      {
        carDetail.map((item) =>{
          return(
            <div className="" style={{padding:'10px'}}>
              <div className="title" style={{display:'flex', justifyContent:'space-between'}}>
                <div className="cardetail-title" style={{display:'flex', gap:'10px',fontSize:'20px',margin:'15px 0'}}>
                    <label style={{display:'flex',gap:'10px'}}><h4>Brand:</h4> {item.brand}</label>
                    <label style={{display:'flex',gap:'10px'}}><h4>Model:</h4> {item.model}</label>
                </div>
              </div>
              <div className="" style={{display:'flex',justifyContent:'center'}}>
                <img src={item.image_url} style={{width:'50%', objectFit: 'cover', borderRadius: '8px',margin:'10px 0'}}/>
              </div>
              <Descriptions bordered column={1} size="middle">
                <Descriptions.Item labelStyle={{ width: "120px" }} label="Brand">{item.brand}</Descriptions.Item>
                <Descriptions.Item labelStyle={{ width: "120px" }} label="Model">{item.model}</Descriptions.Item>
                <Descriptions.Item labelStyle={{ width: "120px" }} label="Registration Number">{item.registration_number}</Descriptions.Item>
                <Descriptions.Item labelStyle={{ width: "120px" }} label="Description">{item.notes}</Descriptions.Item>
              </Descriptions>
            </div>
          )
        })
      }
    </div>
  )
}

export default CarDetails