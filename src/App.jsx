import React from 'react'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Homepage from './Pages/Homepage'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import ScrollToTop from './Components/ScrollToTop'
import BlogPage from './Pages/BlogPage'
import BlogDetails from './Pages/BlogDetails'
import AdminPage from './Pages/Admin/AdminPage'
import CreateCinemaMovie from './Pages/Admin/CreateCinemaMovie'
import CreateStreamingMovie from './Pages/Admin/CreateStreamingMovie'
import CreateYoutubeMovie from './Pages/Admin/CreateYoutubeMovie'
import StreamingPage from './Pages/StreamingPage'
import CinemaMovieDetailPage from './Pages/MovieDetailPages/CinemaMovieDetailPage'
import StreamingMovieDetailPage from './Pages/MovieDetailPages/StreamingMovieDetailPage'
import EditCinemaMovie from './Pages/Admin/Edit/EditCinemaMovie'
import EditStreamingMovie from './Pages/Admin/Edit/EditStreamingMovie'
import EditYoutubeMovie from './Pages/Admin/Edit/EditYoutubeMovie'
import YoutubePage from './Pages/YoutubePage'
import YouTubeMovieDetailPage from './Pages/MovieDetailPages/YouTubeMovieDetailPage'
import CreateBlogPost from './Pages/Admin/CreateBlogPost'
import EditBlogPost from './Pages/Admin/Edit/EditBlogPost'
import AdminBlogPage from './Pages/Admin/AdminBlogPage'
import ContactPage from './Pages/ContactPage'
import SetShowtime from './Pages/Admin/SetShowtime'
import Privacypolicy from './Pages/Privacypolicy'
import CinemaPage from './Pages/CinemaPage'
import CreateAd from './Pages/Admin/CreateAd'
import ViewRunningAds from './Pages/Admin/ViewRunningAds'
import AdminLoginPage from './Pages/Admin/AdminLoginPage'

import UsersPage from './Pages/Admin/Users/UsersPage'
import UserDetailPage from './Pages/Admin/Users/UserDetailPage'

import { AdminContextProvider } from './Context/AdminContext'
import AdminProtectedRoutes from './ProtectedRoutes/AdminProtectedRoutes'
import axios from 'axios'
import DeleteAccountPage from './Pages/DeleteAccountPage'
import DeleteAccountRequest from './Pages/DeleteAccountRequest'
import AdminDashboard from './Components/Admin/AdminDashboard'
import AdminLayout from './Components/Admin/AdminLayout'
import { ToastProvider } from './Context/ToastContext'

import SmmOrdersPage from './Pages/Admin/SmmOrders/SmmOrdersPage'
import VirtualAccountsPage from './Pages/Admin/VirtualAccounts/VirtualAccountsPage'
import VtuTransactionsPage from './Pages/Admin/Vtu/VtuTransactionsPage'
import VtuConfigPage from './Pages/Admin/Vtu/VtuConfigPage'
import AuditLogPage from './Pages/Admin/AuditLog/AuditLogPage'
import ReportsPage from './Pages/Admin/Reports/ReportsPage'
import CommentsPage from './Pages/Admin/Comments/CommentsPage'

axios.defaults.withCredentials = true;

const App = () => {
  return (
    <div>
      <ToastProvider>
      <AdminContextProvider>
      <ScrollToTop/>
      <Navbar/>
      <div className='mt-10'>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cinemamovie/:id" element={<CinemaMovieDetailPage />} />
        <Route path="/streamingmovie/:id" element={<StreamingMovieDetailPage />} />
        <Route path="/youtubemovie/:id" element={<YouTubeMovieDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/youtube" element={<YoutubePage />} />
        <Route path="/streaming" element={<StreamingPage />} />
        <Route path="/cinema" element={<CinemaPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacypolicy" element={<Privacypolicy />} />
        <Route path="/privacy/delete-account" element={<DeleteAccountPage />} />
        <Route path="/privacy/delete-account-request" element={<DeleteAccountRequest />} />

        {/* admin login */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* ADMIN ROUTES */}
        <Route element={<AdminProtectedRoutes />}>
        {/* Shared sidebar shell for the dashboard, Users, and everything added this round. */}
        <Route element={<AdminLayout />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/users/:id" element={<UserDetailPage />} />
          <Route path="/admin/smm-orders" element={<SmmOrdersPage />} />
          <Route path="/admin/virtual-accounts" element={<VirtualAccountsPage />} />
          <Route path="/admin/vtu/transactions" element={<VtuTransactionsPage />} />
          <Route path="/admin/vtu/config" element={<VtuConfigPage />} />
          <Route path="/admin/audit-log" element={<AuditLogPage />} />
          <Route path="/admin/reports" element={<ReportsPage />} />
          <Route path="/admin/comments" element={<CommentsPage />} />
        </Route>

        {/* Legacy movie/blog/ad admin pages - kept outside AdminLayout, unstyled/untouched. */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/createcinemamovie" element={<CreateCinemaMovie />} />
        <Route path="/admin/setshowtime/:id" element={<SetShowtime />} />
        <Route path="/admin/createstreamingmovie" element={<CreateStreamingMovie />} />
        <Route path="/admin/createyoutubemovie" element={<CreateYoutubeMovie />} />
        <Route path="/admin/createblogpost" element={<CreateBlogPost />} />
        <Route path="/admin/editcinemamovie/:id" element={<EditCinemaMovie />} />
        <Route path="/admin/editstreamingmovie/:id" element={<EditStreamingMovie />} />
        <Route path="/admin/edityoutubemovie/:id" element={<EditYoutubeMovie />} />
        <Route path="/admin/editpost/:id" element={<EditBlogPost />} />
        <Route path="/admin/blogposts" element={<AdminBlogPage />} />
        <Route path="/admin/createad" element={<CreateAd />} />
        <Route path="/admin/viewrunningads" element={<ViewRunningAds />} />
        </Route>
      </Routes>
      </div>
      <Footer/>
      </AdminContextProvider>
      </ToastProvider>
    </div>
  )
}

export default App