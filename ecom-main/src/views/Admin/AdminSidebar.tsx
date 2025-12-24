import React from "react";

const AdminSidebar = () => {
    return (
        <div className="page-sidebar">
            <div className="sidebar custom-scrollbar">
                <div className="sidebar-user text-center">
                    <div>
                        <img
                            className="img-60 rounded-circle lazyloaded blur-up"
                            src="../assets/images/dashboard/man.png"
                            alt="User"
                        />
                    </div>
                    <h6 className="mt-3 f-14">JOHN</h6>
                    <p>Ux Designer</p>
                </div>
                <ul className="sidebar-menu">
                    <li>
                        <a className="sidebar-header" href="index.html">
                            <i data-feather="home"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>
                    <li>
                        <a className="sidebar-header" href="javascript:void(0)">
                            <i data-feather="box"></i>
                            <span>Products</span>
                            <i className="fa fa-angle-right pull-right"></i>
                        </a>
                        <ul className="sidebar-submenu">
                            <li>
                                <a href="category.html">
                                    <i className="fa fa-circle"></i>Category
                                </a>
                            </li>
                            <li>
                                <a href="category-sub.html">
                                    <i className="fa fa-circle"></i>Sub Category
                                </a>
                            </li>
                            <li>
                                <a href="product-list.html">
                                    <i className="fa fa-circle"></i>Product List
                                </a>
                            </li>
                            <li>
                                <a href="product-detail.html">
                                    <i className="fa fa-circle"></i>Product Detail
                                </a>
                            </li>
                            <li>
                                <a href="add-product.html">
                                    <i className="fa fa-circle"></i>Add Product
                                </a>
                            </li>
                        </ul>
                    </li>
                    {/* Add more sidebar items here */}
                </ul>
            </div>
        </div>
    );
};

export default AdminSidebar;