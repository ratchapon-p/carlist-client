import React, { useEffect, useState } from 'react'
import { Button, Card, Modal, Form, Input } from 'antd'
import { del, get, post, put } from '../../../utils/httpMethod'
import './PublicCar.css'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux';
import { AppstoreAddOutlined, DeleteOutlined, EditOutlined, FileAddOutlined } from '@ant-design/icons';
import { toast,ToastContainer } from "react-toastify";

const baseURL = import.meta.env.VITE_BASE_URL

const PublicCar = () => {
  const navigate = useNavigate()
  const {userInfo} = useSelector((state) => state?.users?.userAuth)

  const [loading,setLoading] = useState(false)
  const [searchText, setSearchText] = useState({});
  const [dataSource, setDataSource] = useState([])
  const [showDeleteModal,setShowDeleteModal] = useState(false)
  const [editCarModalOpen,setEditCarModalOpen] = useState(false)
  const [deletedCarId, setDeletedCarId] = useState()
  const [actionType, setActionType] = useState('')
  const [currentCar, setCurrentCar] = useState(null)
  const [form] = Form.useForm()

  useEffect(() =>{
    getCarList()
  },[])

  //TODO: ยังไม่ทำเน้นตามหัวข้อดีกว่า
  // const handleSearchChange = (key, value) => {
  //   setSearchText(prev => ({ ...prev, [key]: value }));
  // };

  const getCarList = async() =>{
    setLoading(true)
    const query = {
      limit: 50,
      offSet: 0,
      tz: '+07:00',
      filterdata: {},
      searchText: searchText
    };

    const url = `${baseURL}/cars?${new URLSearchParams({
      limit: query.limit,
      offset: query.offSet,
      tz: encodeURIComponent(query.tz),
      filterdata: JSON.stringify(query.filterdata),
      searchText: JSON.stringify(query.searchText)
    })}`
    try {
      const response = await get(url)
      if (response.success) {
        setDataSource(response.data)
      }
      
    } catch (error) {
      
    }finally{
      setLoading(true)
    }
  }

  const onClickEditCar = async(car) =>{
    setActionType('Edit')
    setEditCarModalOpen(true)
    setCurrentCar(car)
    form.setFieldsValue(car)

  }

  const onClickAddCar = async()=>{
    setCurrentCar(null)
    setActionType('Add')
    setEditCarModalOpen(true)
    form.resetFields()

  }

  const handleFormSubmit = async (values) => {
    try {
      if (actionType === 'Add') {
        const response = await post(`${baseURL}/cars`, values)
        toast.success(response.message)
      } else if (actionType === 'Edit' && currentCar) {
        const response = await put(`${baseURL}/cars/${currentCar.id}`, values)
        toast.success(response.message)
      }
      setEditCarModalOpen(false)
      getCarList()
    } catch (error) {
      toast.error(error.message)
    }
  }
  
  const onClickDeleteCar = async(id) =>{
    const url = `${baseURL}/cars/${id}`
    try {
      const response = await del(url)
      
      toast.success(response.message)
      setTimeout(() => {
      window.location.reload()
    }, 1000)
    } catch (error) {
      console.log("Delete Car Error",error);
      toast.error(error.message)
    }finally{
      setDeletedCarId('')
      setShowDeleteModal(false)
    }
    
    
  }

  return (
    <div style={{padding:'20px 10px 0 10px'}}>
      <div className="page-name" style={{marginBottom:'10px',fontSize:'20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><label>Car List</label> <Button onClick={() => onClickAddCar()} style={{marginRight:'10px'}} type='primary'><FileAddOutlined />Add Car</Button></div>
      <div className="card-content">
          {
            dataSource.map((item) =>{
              
              return (
                <Card
                  key={item.id}
                  hoverable
                  style={{margin:'10px'}}
                  
                >
                <div className="">
                  <div className="title" style={{display: 'flex' ,justifyContent:'space-between'}}>
                    <div className="carlist-title">
                      <label><h4>Brand:</h4> {item.brand}</label>
                      <label><h4>Model:</h4> {item.model}</label>
                    </div>
                    {
                      userInfo ?
                      <div style={{display:'flex',gap:'10px'}}>
                        <Button onClick={() => onClickEditCar(item)}>
                          <EditOutlined style={{cursor:'pointer'}}/>
                        </Button>
                        <Button type='primary' style={{background:'#ff7875'}} onClick={() => {setShowDeleteModal(true); setDeletedCarId(item.id)}}>
                          <DeleteOutlined style={{cursor:'pointer'}}/>
                        </Button>
                      </div>
                      : <></>
                    }
                  </div>
                  <img src={item.image_url} style={{width:'100%',height:'300px', objectFit: 'cover', borderRadius: '8px'}}/>
                  <Button onClick={() => navigate(`/detail/${item.id}`)} style={{width:'100%',marginTop:'10px'}} type='primary'>View detail</Button>
                </div>
              </Card> 
              )
            })
          }
      </div>
      <Modal
        open={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onOk={() => onClickDeleteCar(deletedCarId)}
      >
        Delete Car?
      </Modal>
      <ToastContainer />
      <Modal
        open={editCarModalOpen}
        onCancel={() => setEditCarModalOpen(false)}
        title={`${actionType} - Car`}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
          <Form.Item name="registration_number" label="Registration Number" rules={[{ required: true, message: 'Required' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="brand" label="Brand" rules={[{ required: true, message: 'Required' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="model" label="Model" rules={[{ required: true, message: 'Required' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="notes" label="Notes">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="image_url" label="Image URL" rules={[{ required: true, message: 'Required' }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>

    </div>
  )
}

export default PublicCar