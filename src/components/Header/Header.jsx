import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'antd';
import { LoginOutlined,LogoutOutlined,BellFilled } from '@ant-design/icons';
import './Header.css'
import { useNavigate } from 'react-router-dom';
import { logoutUserAction } from '../../redux/slices/usersSlice/userSlice';


const Header = () => {
    const {error,loading,userInfo} = useSelector((state) => state?.users?.userAuth)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const onClickLogin = () =>{
        navigate('/auth')
    }

    const onClickLogout = () =>{
      dispatch(logoutUserAction())
      window.location.reload();
    }

  return (
    <div className="header-main">
        <div className={`header-services-compoenet ${userInfo ? "" : "not-auth"}`} style={{width: '100%', background: '#c0c0c0ff',maxHeight: '65px'}}>
            <label htmlFor=""></label>
            <div className="logo" >
                Car List
            </div>
            <div className="action-button">
                {
                    <div className="headr-action-button" >{userInfo ? <Button onClick={() => onClickLogout()} type='primary'>Logout <LogoutOutlined /></Button> : <Button type='primary' onClick={() => onClickLogin()}>Login <LoginOutlined /></Button>}</div>
                }
            </div>
        </div>
    </div>
  )
}

export default Header