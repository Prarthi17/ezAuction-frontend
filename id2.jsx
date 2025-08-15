import React from "react";
// If you want global CSS here instead, uncomment:
// import "../../style.css";

const HomePage = () => {
  return (
    <>
      {/* NAV */}
      <div data-copilot="true" className="nav">
        <div
          className="nav_container w-nav"
          role="banner"
          data-duration="400"
          data-animation="default"
          data-easing="ease"
          data-easing2="ease"
          data-collapse="medium"
          data-no-scroll="1"
        >
          <div className="nav_left">
            <a href="#" className="nav_logo w-inline-block" aria-label="Logo">
              <div className="nav_logo-icon">
                <svg width="100%" height="100%" viewBox="0 0 33 33" preserveAspectRatio="xMidYMid meet">
                  <path
                    d="M28,0H5C2.24,0,0,2.24,0,5v23c0,2.76,2.24,5,5,5h23c2.76,0,5-2.24,5-5V5c0-2.76-2.24-5-5-5ZM29,17c-6.63,0-12,5.37-12,12h-1c0-6.63-5.37-12-12-12v-1c6.63,0,12-5.37,12-12h1c0,6.63,5.37,12,12,12v1Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div className="paragraph_large margin-bottom_none">
                Welcome to your auction adventure!
              </div>
            </a>

            <nav role="navigation" className="nav_menu w-nav-menu">
              <ul role="list" className="nav_menu-list w-list-unstyled">
                <li className="nav_menu-list-item">
                  <div data-delay="0" data-hover="false" className="nav_dropdown-menu w-dropdown">
                    <div className="nav_link w-dropdown-toggle">
                      <div>Explore</div>
                      <div className="nav-caret w-icon-dropdown-toggle" />
                    </div>

                    {/* Mega menu */}
                    <nav className="mega-nav_dropdown-list w-dropdown-list">
                      <div className="mega-nav_dropdown-list-wrapper">
                        <ul
                          role="list"
                          className="grid_3-col tablet-1-col gap-medium margin-bottom_none w-list-unstyled"
                        >
                          <li
                            id="w-node-_6834ea16-81cf-d304-337c-e1249bfd0bd1-4d562d54"
                            className="w-node-_40fb7bc7-1d5c-aefe-78b9-c526721783b2-7217839e"
                          >
                            <div className="w-layout-grid grid_3-col tablet-1-col gap-small">
                              <div>
                                <div className="eyebrow">Auction Categories</div>
                                <ul role="list" className="mega-nav_list w-list-unstyled">
                                  <li className="margin-bottom_none">
                                    <a href="#" className="mega-nav_link-item w-inline-block">
                                      <div className="icon_medium">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 32 32" fill="currentColor">
                                          <path d="m25.7 9.3l-7-7A.9.9 0 0 0 18 2H8a2.006 2.006 0 0 0-2 2v24a2.006 2.006 0 0 0 2 2h16a2.006 2.006 0 0 0 2-2V10a.9.9 0 0 0-.3-.7M18 4.4l5.6 5.6H18ZM24 28H8V4h8v6a2.006 2.006 0 0 0 2 2h6Z" />
                                        </svg>
                                      </div>
                                      <div
                                        id="w-node-_6834ea16-81cf-d304-337c-e1249bfd0bdc-4d562d54"
                                        className="w-node-_40fb7bc7-1d5c-aefe-78b9-c526721783bd-7217839e"
                                      >
                                        <div><strong>Live Bidding</strong></div>
                                        <div className="paragraph_small text-color_secondary">
                                          Join the excitement of live auctions and place your bids in real-time.
                                        </div>
                                      </div>
                                    </a>
                                  </li>

                                  {/* Repeat other list items similarly... */}
                                </ul>
                              </div>

                              {/* User Guides + Support columns omitted for brevity; copy your HTML blocks here with className fixes */}
                            </div>
                          </li>

                          {/* Right-side card */}
                          <li
                            id="w-node-_6834ea16-81cf-d304-337c-e1249bfd0c42-4d562d54"
                            className="flex_horizontal w-node-_40fb7bc7-1d5c-aefe-78b9-c52672178423-7217839e"
                          >
                            <a href="#" className="card-link is-inverse flex-child_expand w-inline-block">
                              <div className="card_body">
                                <div className="heading_h3">Bid like a pro</div>
                                <p className="paragraph_small text-color_inverse-secondary">
                                  Discover the thrill of live auctions and secure your winning bid.
                                </p>
                                <div className="margin_top-auto">
                                  <div className="button-group">
                                    <div className="text-button is-secondary">
                                      <div>Start now</div>
                                      <div className="button_icon">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 16 16" fill="none">
                                          <path d="M2 8H14.5M14.5 8L8.5 2M14.5 8L8.5 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                                        </svg>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </nav>
                  </div>
                </li>

                <li className="nav_menu-list-item">
                  <a href="#" className="nav_link w-inline-block"><div>About Us</div></a>
                </li>
                <li className="nav_menu-list-item">
                  <a href="#" className="nav_link w-inline-block"><div>Blog</div></a>
                </li>
                <li className="nav_menu-list-item">
                  <div data-delay="0" data-hover="false" className="nav_dropdown-menu w-dropdown">
                    <div className="nav_link w-dropdown-toggle">
                      <div>Support</div>
                      <div className="nav-caret w-icon-dropdown-toggle" />
                    </div>
                    <div className="nav_dropdown-list-1 w-dropdown-list">
                      <div className="nav-menu_dropdown-list-wrapper">
                        <ul role="list" className="flex_vertical margin-bottom_none w-list-unstyled">
                          <li className="margin-bottom_none">
                            <a href="#" className="nav_dropdown-link w-inline-block">
                              <div className="button_label">Resources</div>
                            </a>
                          </li>
                          <li className="margin-bottom_none">
                            <a href="#" className="nav_dropdown-link w-inline-block">
                              <div className="button_label">Contact</div>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </nav>
          </div>

          <div className="nav_right">
            <div className="button-group margin-top_none">
              <a href="#" className="button w-inline-block">
                <div className="button_label">Join now</div>
              </a>
            </div>
          </div>

          <div className="nav_mobile-menu-button w-nav-button">
            <div className="icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                <g className="nc-icon-wrapper" strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1.5" fill="none" stroke="currentColor" strokeMiterlimit="10">
                  <line x1="1" y1="12" x2="23" y2="12" />
                  <line x1="1" y1="5" x2="23" y2="5" />
                  <line x1="1" y1="19" x2="23" y2="19" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* HEADER (hero) */}
      <header data-copilot="true" className="section max-height_100vh_desktop overflow_hidden flex_horizontal is-y-center">
        <div className="container is-max">
          <div className="w-layout-grid grid_2-col tablet-1-col gap-large">
            <div
              id="w-node-_2ddb892b-4bbe-fab3-5ca1-78c1bee31291-bee3128e"
              className="header max-width_small w-node-_33c70444-b738-a89b-74b2-fecd3dc4004d-f0149609"
            >
              <h1 className="heading_h1">Bid live. Win big. Repeat.</h1>
              <p className="subheading">
                Join the action with real-time bidding, private rooms, and a rush you won’t forget. Auctions just got personal—ready to play?
              </p>
              <a href="#" className="button w-button">Start bidding</a>
            </div>

            {/* Right hero image columns: keep your existing structure */}
            <div className="w-layout-grid grid_2-col gap-small">
              {/* ... Copy image blocks from your HTML, convert class -> className, self-close <img /> ... */}
            </div>
          </div>
        </div>
      </header>

      {/* SECTION: Featured content */}
      <section data-copilot="true" className="section">
        <div className="container">
          <a href="#" className="margin-bottom_small link-content-block w-inline-block">
            <div className="w-layout-grid grid_3-col tablet-1-col gap-small">
              <img
                width="683"
                height="455"
                alt="image of interactive lesson on tablet"
                src="https://cdn.prod.website-files.com/689e24149d31a6e9f0149603/689e29d4f79eb43e1e921635_93a330a1-43ea-49a0-a67f-bb3241a9494f.avif"
                loading="lazy"
                className="image_cover ratio_3x2 w-node-_0d29a2da-8473-83c6-abe9-6c50741b4eec-f0149609"
              />
              <div className="w-node-_0d29a2da-8473-83c6-abe9-6c50741b4efc-f0149609">
                <div className="tag_group margin-bottom_xsmall">
                  <div className="tag">Auction Date</div>
                </div>
                <h3 className="heading_h3">Bid Like a Pro</h3>
                <p>Join the excitement of live bidding and secure your dream items in real-time.</p>
                <div className="flex_horizontal is-y-center gap-xsmall">
                  <div className="avatar">
                    <img
                      width="64"
                      height="64"
                      alt="[headshot]"
                      src="https://cdn.prod.website-files.com/689e24149d31a6e9f0149603/689e29d4adcbdc33974640ba_86e9cf2f-ca7e-403d-b61b-ee80ffde3c32.avif"
                      loading="lazy"
                      className="image_cover"
                    />
                  </div>
                  <div>
                    <div className="paragraph_small margin-bottom_none">Taylor Smith</div>
                    <div className="paragraph_small margin-bottom_none">Oct 15, 2023</div>
                  </div>
                </div>
              </div>
            </div>
          </a>

          <div className="divider margin-bottom_small" />

          {/* Grid of cards below... replicate your remaining blocks */}
        </div>
      </section>
    </>
  );
};

export default HomePage;