import React from "react";
import "./css.css";
import "./demo.css";
export const Demo = () => {
  return (
    <header
      id="header"
      className="header has-sticky sticky-jump sticky-hide-on-scroll"
    >
      <div className="header-wrapper">
        <div id="masthead" className="header-main ">
          <div
            className="header-inner flex-row container logo-left medium-logo-center"
            role="navigation"
          >
            <div id="logo" className="flex-col logo">
              <a
                href="https://trungtamhaivan.com/"
                title="Trung Tâm Dạy Nghề Và Đào Tạo Sát Hạch Lái Xe Hải Vân - Trường dạy lái xe hải vân | Trường lái hải vân | Trung tâm dạy lái xe hải vân | Trường dạy lái xe hải vân biên hòa – đồng nai | Dạy lái xe Biên Hòa | Học lái xe Hải Vân | Học lái xe biên hòa | Dạy Lái Xe | Khóa đào tạo lái xe biên hòa | Học lái xe hạng B1 | Học lái xe hạng B2 | Học lái xe Hạng C | Học lái xe hạng A1"
                rel="home"
              >
                <img
                  width={512}
                  height={512}
                  src="https://trungtamhaivan.com/wp-content/uploads/2021/07/cropped-LOGO-HAIVAN-THAYTRUN.jpg"
                  className="header_logo header-logo"
                  alt="Trung Tâm Dạy Nghề Và Đào Tạo Sát Hạch Lái Xe Hải Vân"
                />
                <img
                  width={512}
                  height={512}
                  src="https://trungtamhaivan.com/wp-content/uploads/2021/07/cropped-LOGO-HAIVAN-THAYTRUN.jpg"
                  className="header-logo-dark"
                  alt="Trung Tâm Dạy Nghề Và Đào Tạo Sát Hạch Lái Xe Hải Vân"
                />
              </a>
            </div>
            {/* Mobile Left Elements */}
            <div className="flex-col show-for-medium flex-left">
              <ul className="mobile-nav nav nav-left ">
                <li className="nav-icon has-icon">
                  <div className="header-button">
                    {" "}
                    <a
                      href="#"
                      data-open="#main-menu"
                      data-pos="left"
                      data-bg="main-menu-overlay"
                      data-color
                      className="icon primary button circle is-small"
                      aria-label="Menu"
                      aria-controls="main-menu"
                      aria-expanded="false"
                    >
                      <i className="icon-menu" />
                      <span className="menu-title uppercase hide-for-small">
                        Menu
                      </span>{" "}
                    </a>
                  </div>{" "}
                </li>{" "}
              </ul>
            </div>
            {/* Left Elements */}
            <div
              className="flex-col hide-for-medium flex-left
      flex-grow"
            >
              <ul className="header-nav header-nav-main nav nav-left  nav-line-bottom nav-uppercase">
                <li
                  id="menu-item-9"
                  className="menu-item menu-item-type-post_type menu-item-object-page menu-item-home menu-item-9 menu-item-design-container-width"
                >
                  <a
                    href="https://trungtamhaivan.com/"
                    className="nav-top-link"
                  >
                    Trang chủ
                  </a>
                </li>
                <li
                  id="menu-item-1875"
                  className="menu-item menu-item-type-post_type menu-item-object-page menu-item-1875 menu-item-design-default"
                >
                  <a
                    href="https://trungtamhaivan.com/trung-tam-hoc-lai-xe-hai-van/"
                    className="nav-top-link"
                  >
                    GIỚI THIỆU
                  </a>
                </li>
                <li
                  id="menu-item-4086"
                  className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-4086 menu-item-design-default has-dropdown"
                >
                  <a href="#" className="nav-top-link">
                    KHÓA HỌC
                    <i className="icon-angle-down" />
                  </a>
                  <ul
                    className="sub-menu nav-dropdown nav-dropdown-default dark dropdown-uppercase"
                    style={{}}
                  >
                    <li
                      id="menu-item-4070"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-4070"
                    >
                      <a href="https://trungtamhaivan.com/hoc-lai-xe-hang-b1/">
                        HỌC LÁI XE HẠNG B1
                      </a>
                    </li>
                    <li
                      id="menu-item-4015"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-4015"
                    >
                      <a href="https://trungtamhaivan.com/hoc-lai-xe-hang-b2/">
                        HỌC LÁI XE HẠNG B2
                      </a>
                    </li>
                    <li
                      id="menu-item-788"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-788"
                    >
                      <a href="https://trungtamhaivan.com/hoc-lai-xe-hang-c/">
                        HỌC LÁI XE HẠNG C
                      </a>
                    </li>
                    <li
                      id="menu-item-4162"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-4162"
                    >
                      <a href="https://trungtamhaivan.com/nang-hang-c-d-e-f/">
                        NÂNG HẠNG C-D-E-F
                      </a>
                    </li>
                  </ul>
                </li>
                <li
                  id="menu-item-4819"
                  className="menu-item menu-item-type-custom menu-item-object-custom menu-item-has-children menu-item-4819 menu-item-design-default has-dropdown"
                >
                  <a href="#" className="nav-top-link">
                    TÀI LIỆU
                    <i className="icon-angle-down" />
                  </a>
                  <ul
                    className="sub-menu nav-dropdown nav-dropdown-default dark dropdown-uppercase"
                    style={{}}
                  >
                    <li
                      id="menu-item-4975"
                      className="menu-item menu-item-type-custom menu-item-object-custom menu-item-4975"
                    >
                      <a href="https://trungtamhaivan.com/meo-ly-thuyet-va-phan-mem-600-cau-hoi-ly-thuyet-lai-xe-a1-a2-b1-b2-c/">
                        PHẦN MỀM LÝ THUYẾT 600 CÂU
                      </a>
                    </li>
                    <li
                      id="menu-item-4971"
                      className="menu-item menu-item-type-custom menu-item-object-custom menu-item-4971"
                    >
                      <a href="https://trungtamhaivan.com/ban-moi-nhat-phan-mem-mo-phong-120-tinh-huong-giao-thong/">
                        PHẦN MỀM 120 TÌNH HUỐNG
                      </a>
                    </li>
                    <li
                      id="menu-item-4776"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-4776"
                    >
                      <a href="https://trungtamhaivan.com/hoc-ly-thuyet-o-to/">
                        HỌC LÝ THUYẾT Ô TÔ
                      </a>
                    </li>
                    <li
                      id="menu-item-4841"
                      className="menu-item menu-item-type-post_type menu-item-object-page menu-item-4841"
                    >
                      <a href="https://trungtamhaivan.com/hoc-ly-thuyet-mo-to/">
                        HỌC LÝ THUYẾT MÔ TÔ
                      </a>
                    </li>
                  </ul>
                </li>
                <li
                  id="menu-item-2714"
                  className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-has-children menu-item-2714 menu-item-design-default has-dropdown"
                >
                  <a
                    href="https://trungtamhaivan.com/tin-tuc/"
                    className="nav-top-link"
                  >
                    TIN TỨC
                    <i className="icon-angle-down" />
                  </a>
                  <ul
                    className="sub-menu nav-dropdown nav-dropdown-default dark dropdown-uppercase"
                    style={{}}
                  >
                    <li
                      id="menu-item-4921"
                      className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-4921"
                    >
                      <a href="https://trungtamhaivan.com/tin-tuc/thong-bao/">
                        THÔNG BÁO
                      </a>
                    </li>
                    <li
                      id="menu-item-4919"
                      className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-4919"
                    >
                      <a href="https://trungtamhaivan.com/tin-tuc/giao-thong/">
                        GIAO THÔNG
                      </a>
                    </li>
                    <li
                      id="menu-item-4920"
                      className="menu-item menu-item-type-taxonomy menu-item-object-category menu-item-4920"
                    >
                      <a href="https://trungtamhaivan.com/tin-tuc/kinh-nghiem-lai-xe/">
                        KINH NGHIỆM LÁI XE
                      </a>
                    </li>
                  </ul>
                </li>
                <li
                  id="menu-item-4721"
                  className="menu-item menu-item-type-custom menu-item-object-custom menu-item-4721 menu-item-design-default"
                >
                  <a
                    href="https://trungtamhaivan.com/lien-he"
                    className="nav-top-link"
                  >
                    LIÊN HỆ
                  </a>
                </li>
              </ul>
            </div>
            <div className="flex-col hide-for-medium flex-right">
              <ul className="header-nav header-nav-main nav nav-right  nav-line-bottom nav-uppercase">
                <li className="html header-button-1">
                  <div className="header-button">
                    <a
                      rel="noopener noreferrer"
                      href="https://trungtamhaivan.com/120-tinh-huong-mo-phong-lai-xe/"
                      target="_blank"
                      className="button alert is-medium"
                      style={{ borderRadius: 99 }}
                    >
                      <span>THI 120 TÌNH HUỐNG</span>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            <div className="flex-col show-for-medium flex-right">
              <ul className="mobile-nav nav nav-right "></ul>
            </div>
          </div>
        </div>
        <div className="header-bg-container fill">
          <div className="header-bg-image fill" />
          <div className="header-bg-color fill" />
        </div>{" "}
      </div>
    </header>
  );
};
