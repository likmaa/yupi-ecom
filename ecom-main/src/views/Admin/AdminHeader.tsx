import React from "react";

const AdminHeader = () => {
    return (
        <div className="page-main-header">
            <div className="main-header-left">
                <div className="logo-wrapper">
                    <a href="index.html">
                        <img
                            className="blur-up lazyloaded"
                            src="/logo.png"
                            alt="Logo"
                        />
                    </a>
                </div>
            </div>
            <div className="main-header-right">
                <div className="mobile-sidebar">
                    <div className="media-body text-end switch-sm">
                        <label className="switch">
                            <input id="sidebar-toggle" type="checkbox" checked />
                            <span className="switch-state"></span>
                        </label>
                    </div>
                </div>
                <div className="nav-right col">
                    <ul className="nav-menus">
                        <li>
                            <form className="form-inline search-form">
                                <div className="form-group">
                                    <input
                                        className="form-control-plaintext"
                                        type="search"
                                        placeholder="Search.."
                                    />
                                    <span className="d-sm-none mobile-search">
                                        <i data-feather="search"></i>
                                    </span>
                                </div>
                            </form>
                        </li>
                        <li className="onhover-dropdown">
                            <a className="txt-dark" href="javascript:void(0)">
                                <h6>EN</h6>
                            </a>
                            <ul className="language-dropdown onhover-show-div p-20">
                                <li>
                                    <a href="javascript:void(0)" data-lng="pt">
                                        <i className="flag-icon flag-icon-uy"></i> Portuguese
                                    </a>
                                </li>
                                <li>
                                    <a href="javascript:void(0)" data-lng="es">
                                        <i className="flag-icon flag-icon-um"></i> Spanish
                                    </a>
                                </li>
                                <li>
                                    <a href="javascript:void(0)" data-lng="en">
                                        <i className="flag-icon flag-icon-is"></i> English
                                    </a>
                                </li>
                                <li>
                                    <a href="javascript:void(0)" data-lng="fr">
                                        <i className="flag-icon flag-icon-nz"></i> French
                                    </a>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <a
                                className="text-dark"
                                href="#!"
                                onClick={() => {
                                    // Add toggle fullscreen logic here
                                }}
                            >
                                <i data-feather="maximize"></i>
                            </a>
                        </li>
                        <li className="onhover-dropdown">
                            <i data-feather="bell"></i>
                            <span className="badge badge-pill badge-primary pull-right notification-badge">
                                3
                            </span>
                            <span className="dot"></span>
                            <ul className="notification-dropdown custom-scrollbar onhover-show-div p-0">
                                <li>
                                    <div className="media">
                                        <div className="notification-icons bg-success me-3">
                                            <i data-feather="thumbs-up"></i>
                                        </div>
                                        <div className="media-body">
                                            <h6 className="font-success">Someone Likes Your Posts</h6>
                                            <p className="mb-0"> 2 Hours Ago</p>
                                        </div>
                                    </div>
                                </li>
                                {/* Add more notifications here */}
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AdminHeader;