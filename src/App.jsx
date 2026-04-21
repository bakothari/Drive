import { LiaSearchSolid } from 'react-icons/lia';
import drive from './assets/drive.png';
import { MdOutlineOfflinePin, MdContactSupport } from "react-icons/md";
import { CiSettings, CiFileOn } from "react-icons/ci";
import { IoMdMenu } from "react-icons/io";
import {
  MdOutlineHome,
  MdOutlineDevices,
  MdAccessTime,
  MdOutlineStarBorder,
  MdDeleteOutline
} from "react-icons/md";

import { FaRegFolder, FaPlus } from "react-icons/fa";
import { IoMdCloudOutline } from "react-icons/io";

import './App.css';

function App() {
  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">

        <div className="left-s">
          <div className="logo">
            <img src={drive} alt="drive" />
            <span>Drive</span>
          </div>
        </div>

        <div className="middle">
          <div className="search-box">
            <LiaSearchSolid />
            <input type="text" placeholder="Search in Drive" />
          </div>
        </div>

        <div className="right-s">
          <ul>
            <li><MdOutlineOfflinePin /></li>
            <li><MdContactSupport /></li>
            <li><CiSettings /></li>
            <li><IoMdMenu /></li>
            <li><div className="profile">BK</div></li>
          </ul>
        </div>

      </div>

      {/* MAIN LAYOUT */}
      <div className="main">

        {/* SIDEBAR */}
        <div className="sidebar">

          <button className="new-btn">
            <FaPlus /> <span>New</span>
          </button>

          <ul>
            <li className="active"><MdOutlineHome /> Home</li>
            <li><FaRegFolder /> My Drive</li>
            <li><MdOutlineDevices /> Computers</li>
            <li><MdOutlineHome /> Shared with me</li>
            <li><MdAccessTime /> Recent</li>
            <li><MdOutlineStarBorder /> Starred</li>
            <li><MdDeleteOutline /> Bin</li>
            <li><IoMdCloudOutline /> Storage</li>
          </ul>

          <div className="storage">
            <div className="bar">
              <div className="fill"></div>
            </div>
            <p>7.41 GB of 15 GB used</p>
            <button className="storage-btn">Get more storage</button>
          </div>

        </div>

        {/* MAIN CONTENT */}
        <div className="content">
          <h2>Welcome to Drive</h2>
          <div className='table-name'>
                <table>
                <tr>
                <th>Name</th>
                <th>Reason Suggested</th>
                <th>Owner</th>
                <th>Location</th>
                </tr>
                <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Created July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
                </tr>
              <tr>
                <th><CiFileOn className='file' />Files.txt</th>
                <th>You Created On Aug 23</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Name.cpp</th>
                <th>You Created July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Created July On 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Uploaded On July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>program files</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Created Feb 2026</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Created Octomber 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Created July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Uploaded July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              <tr>
                <th><CiFileOn className='file' />Index.html</th>
                <th>You Uploaded July 2025</th>
                <th><div className="profile">BK</div></th>
                <th>Filter</th>
              </tr>
              
                </table>

          </div>
        </div>
        
      </div>
    </>
  );
}
export default App;