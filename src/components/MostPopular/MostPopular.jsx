import popular_01 from "../../assets/images/popular-01.jpg"
import popular_02 from "../../assets/images/popular-02.jpg"
import popular_03 from "../../assets/images/popular-03.jpg"
import popular_04 from "../../assets/images/popular-04.jpg"
import popular_05 from "../../assets/images/popular-05.jpg"
import popular_06 from "../../assets/images/popular-06.jpg"
import popular_07 from "../../assets/images/popular-07.jpg"
import popular_08 from "../../assets/images/popular-08.jpg"

import "./MostPopular.css"

function MostPopular(){
    return (
        <div className="most-popular">
            <div className="row">
              <div className="col-lg-12">
                <div className="heading-section">
                  <h4><em>Most Popular</em> Right Now</h4>
                </div>
                <div className="row">
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_01} alt="" />
                      <h4>Fortnite<br /><span>Sandbox</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_02} alt="" />
                      <h4>PubG<br /><span>Battle S</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_03} alt="" />
                      <h4>Dota2<br /><span>Steam-X</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_04} alt="" />
                      <h4>CS-GO<br /><span>Legendary</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="item">
                      <div className="row">
                        <div className="col-lg-6 col-sm-6">
                          <div className="item inner-item">
                            <img src={popular_05} alt="" />
                            <h4>Mini Craft<br /><span>Legendary</span></h4>
                            <ul>
                              <li><i className="fa fa-star"></i> 4.8</li>
                              <li><i className="fa fa-download"></i> 2.3M</li>
                            </ul>
                          </div>
                        </div>
                        <div className="col-lg-6 col-sm-6">
                          <div className="item">
                            <img src={popular_06} alt="" />
                            <h4>Eagles Fly<br /><span>Matrix Games</span></h4>
                            <ul>
                              <li><i className="fa fa-star"></i> 4.8</li>
                              <li><i className="fa fa-download"></i> 2.3M</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_07} alt="" />
                      <h4>Warface<br /><span>Max 3D</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-3 col-sm-6">
                    <div className="item">
                      <img src={popular_08} alt="" />
                      <h4>Warcraft<br /><span>Legend</span></h4>
                      <ul>
                        <li><i className="fa fa-star"></i> 4.8</li>
                        <li><i className="fa fa-download"></i> 2.3M</li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="main-button">
                      <a href="browse.html">Discover Popular</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
    )
}

export default MostPopular