import React, { useContext } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import Adminlayout from "./Adminlayout";
import AdminEventLayout from "./event-details/AdminEventLayout";
import AdminEventList from "./event-details/AdminEventList";
import AdminEventAdd from "./event-details/AdminEventAdd";
import StartupSupportLayout from "./support-details/startup-support-page/StartupSupportLayout";
import StartupSupportList from "./support-details/startup-support-page/StartupSupportList";
import StartupSupportDetails from "./support-details/startup-support-page/StartupSupportDetails";
import TeamSupportLayout from "./support-details/team-support-page/TeamSupportLayout";
import TeamSupportList from "./support-details/team-support-page/TeamSupportList";
// import TeamSupportDetails from './support-details/team-support-page/TeamSupportDetails'
import AdminSupportRaiseTicket from "./support-details/AdminSupportRaiseTicket";
import AdminUserLayout from "./user-details/AdminUserLayout";
import AdminUserList from "./user-details/AdminUserList";
import AdminSupportLayout from "./support-details/AdminSupportLayout";
import DepartmentLayout from "./department-details/DepartmentLayout";
import DepartmentList from "./department-details/DepartmentList";
import DepartmentAdd from "./department-details/DepartmentAdd";
import DepartmentDetails from "./department-details/info-page/DepartmentDetails";
import AdminEventHistory from "./event-details/AdminEventHistory";
import MeetingLayout from "./meeting-details/MeetingLayout";
import MeetingList from "./meeting-details/MeetingList";
import MeetingReport from "./meeting-details/MeetingReport";
import MeetingAdd from "./meeting-details/MeetingAdd";
import AdminSupportDashboard from "./support-details/AdminSupportDashboard";
import BudgetLayout from "./budget-details/BudgetLayout";
import BudgetAllocation from "./budget-details/BudgetAllocation";
import BudgetReport from "./budget-details/BudgetReport";
import BudgetAdd from "./budget-details/BudgetAdd";
import ReportLayout from "./report-details/ReportLayout";
import ReportDocuments from "./report-details/ReportDocuments";
import AdminDashboard from "./dashboard-details/AdminDashboard";
import DepartmentAddCS from "./department-details/DepartmentAddCS";
import DataContext from "../../context/DataContext";
import AdminEventVenue from "./event-details/venue-details/AdminEventVenue";
import SmartcardLayout from "./smartcard-details/SmartcardLayout";
import Smartcardlist from "./smartcard-details/Smartcardlist";
import ServicePartnersLayout from "./servicepartners-details/ServicePartnersLayout";
import Servicepartnerslist from "./servicepartners-details/Servicepartnerslist";
import StartupImports from "./startup_imports/StartupImports";
import TendersLayout from "./tender-details/TendersLayout";
import TendersList from "./tender-details/TendersList";
import TendersAdd from "./tender-details/TenderAdd";
import EventsandMediaLayout from "./events-and-media-details/EventsandMediaLayout";
import PopupLayout from "./Popup-Management-page/PopupLayout";
import PopupList from "./Popup-Management-page/PopupList";
import PopupAdd from "./Popup-Management-page/PopupAdd";
import CareerLayout from "./careers-details/CareerLayout";
import ProjectLayout from "./project-page/projectlayout";
import ProjectList from "./project-page/projectList";
import ProjectDetails from "./project-page/projectdetails";
import ProjectPersonAdd from "./project-page/ProjectPersonAdd";

import TnfestLayout from "./Tnfest-Module/TnfestLayout";
import NewPageLayout from "../home-module/new-page-details/NewPageLayout";

import AdminEventViewdetails from "./event-details/AdminEventViewdetails";
import SearchEngineLayout from "./Search-engine-Page/SearchEngineLayout";
import SearchEngineList from "./Search-engine-Page/SearchEngineList";
import SearchEngineAdd from "./Search-engine-Page/SearchEngineAdd";
import TeamsLayout from "./teams-details/TeamsLayout";
import TeamsList from "./teams-details/TeamsList";
import TeamsAdd from "./teams-details/TeamsAdd";
import { MainPage } from "../home-module/new-page-details/pages";
import HomePageLayout from "./home-page/HomepageLayout";
import CSDashboard from "./dashboard-details/CSDashboard";

const Adminroutes = () => {
  const { hasPrivilege } = useContext(DataContext);
  const role = localStorage.getItem("role");
  return (
    <main>
      <Routes>
        <Route path="/admin" element={<Adminlayout />}>
          {/* <Route
            path="/admin"
            element={
              <Navigate
                replace
                to={hasPrivilege("1") ? "/admin/dashboard" : "/admin/home"}
              />
            }
          /> */}
          {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
          <Route path="/admin/dashboard" element={<CSDashboard />} />
          <Route path="/admin/event" element={<AdminEventLayout />}>
            <Route
              path="/admin/event"
              element={<Navigate replace to="/admin/event/list" />}
            />
            <Route path="/admin/event/list" element={<AdminEventList />} />
            <Route path="/admin/event/add" element={<AdminEventAdd />} />
            <Route path="/admin/event/venue" element={<AdminEventVenue />} />

            <Route path="/admin/event/:id" element={<AdminEventAdd />} />
            <Route
              path="/admin/event/history"
              element={<AdminEventHistory />}
            />
          </Route>

          <Route path="/admin/support" element={<AdminSupportLayout />}>
            <Route
              path="/admin/support"
              element={
                <Navigate
                  replace
                  to={
                    hasPrivilege("42")
                      ? "/admin/support/dashboard"
                      : "/admin/support/startup"
                  }
                />
              }
            />
            <Route
              path="/admin/support/startup"
              element={<StartupSupportLayout />}
            >
              <Route
                path="/admin/support/startup"
                element={<Navigate replace to="/admin/support/startup/list" />}
              />
              <Route
                path="/admin/support/startup/list"
                element={<StartupSupportList />}
              />
              <Route
                path="/admin/support/startup/:id"
                element={<StartupSupportDetails name={"startup"} />}
              />
              <Route
                path="/admin/support/startup/raise"
                element={<AdminSupportRaiseTicket name={"startup"} />}
              />
            </Route>
            <Route path="/admin/support/team" element={<TeamSupportLayout />}>
              <Route
                path="/admin/support/team"
                element={<Navigate replace to="/admin/support/team/list" />}
              />
              <Route
                path="/admin/support/team/list"
                element={<TeamSupportList />}
              />
              <Route
                path="/admin/support/team/:id"
                element={<StartupSupportDetails name={"team"} />}
              />
              <Route
                path="/admin/support/team/raise"
                element={<AdminSupportRaiseTicket name={"team"} />}
              />
            </Route>
            <Route
              path="/admin/support/dashboard"
              element={<AdminSupportDashboard name={"dashboard"} />}
            />
          </Route>
          <Route path="/admin/user" element={<AdminUserLayout />}>
            <Route
              path="/admin/user"
              element={<Navigate replace to="/admin/user/list" />}
            />
            <Route path="/admin/user/list" element={<AdminUserList />} />
          </Route>
          <Route path="/admin/department" element={<DepartmentLayout />}>
            <Route
              path="/admin/department"
              element={<Navigate replace to="/admin/department/list" />}
            />
            <Route path="/admin/department/list" element={<DepartmentList />} />
            <Route
              path="/admin/department/add"
              element={
                role === "CHIEF-SECRETARY" ? (
                  <DepartmentAddCS />
                ) : (
                  <DepartmentAdd />
                )
              }
            />
            <Route
              path="/admin/department/update/:id"
              element={<DepartmentAdd />}
            />
            <Route
              path="/admin/department/:id"
              element={<DepartmentDetails />}
            />
          </Route>
          <Route path="/admin/meeting" element={<MeetingLayout />}>
            <Route
              path="/admin/meeting"
              element={<Navigate replace to="/admin/meeting/list" />}
            />
            <Route path="/admin/meeting/list" element={<MeetingList />} />
            <Route path="/admin/meeting/report" element={<MeetingReport />} />
            <Route path="/admin/meeting/add" element={<MeetingAdd />} />
            <Route path="/admin/meeting/update/:id" element={<MeetingAdd />} />
          </Route>
          <Route path="/admin/budget" element={<BudgetLayout />}>
            <Route
              path="/admin/budget"
              element={<Navigate replace to="/admin/budget/allocation" />}
            />
            <Route
              path="/admin/budget/allocation"
              element={<BudgetAllocation />}
            />
            <Route path="/admin/budget/report" element={<BudgetReport />} />
            <Route path="/admin/budget/add" element={<BudgetAdd />} />
            <Route path="/admin/budget/update/:id" element={<BudgetAdd />} />
          </Route>
          <Route path="/admin/report" element={<ReportLayout />}>
            <Route
              path="/admin/report"
              element={<Navigate replace to="/admin/report/documents" />}
            />
            <Route
              path="/admin/report/documents"
              element={<ReportDocuments />}
            />
          </Route>
          <Route path="/admin/smartcard" element={<SmartcardLayout />}>
            <Route
              path="/admin/smartcard"
              element={
                <Navigate
                  replace
                  to={hasPrivilege("51") ? "/admin/smartcard/list" : "/admin"}
                />
              }
            />
            <Route path="/admin/smartcard/list" element={<Smartcardlist />} />
          </Route>
          <Route
            path="/admin/servicepartners"
            element={<ServicePartnersLayout />}
          >
            <Route
              path="/admin/servicepartners"
              element={
                <Navigate
                  replace
                  to={
                    hasPrivilege("53")
                      ? "/admin/servicepartners/list"
                      : "/admin"
                  }
                />
              }
            />
            <Route
              path="/admin/servicepartners/list"
              element={<Servicepartnerslist />}
            />
          </Route>
          <Route path="event/:id" element={<AdminEventViewdetails />} />
          <Route path="/admin/import" element={<StartupImports />} />
          <Route path="/admin/events/list" element={<EventsandMediaLayout />} />
          <Route path="/admin/page" element={<TnfestLayout />} />
          <Route
            path="/admin/page/preview"
            element={<NewPageLayout path="admin" />}
          >
            <Route
              path="/admin/page/preview"
              index
              element={<MainPage path={"admin"} />}
            />
          </Route>
          <Route path="/admin/careers/list" element={<CareerLayout />} />
          <Route path="/admin/tender" element={<TendersLayout />}>
            <Route
              path="/admin/tender"
              element={<Navigate replace to="/admin/tender/list" />}
            />
            <Route path="/admin/tender/list" element={<TendersList />} />
            <Route path="/admin/tender/add" element={<TendersAdd />} />
            <Route path="/admin/tender/:id" element={<TendersAdd />} />
          </Route>
          {/* 
          <Route path="/admin/project" element={<ProjectLayout />}>
            <Route
              path="/admin/project"
              element={<Navigate replace to="/admin/project/list" />}
            />
            <Route
              path="/admin/project/list"
              element={<ProjectList />}
            />
          
             <Route path="/admin/project/:id" element={<ProjectDetails />} /> */}

          <Route path="/admin/project" element={<ProjectLayout />}>
            <Route
              path="/admin/project"
              element={<Navigate replace to="/admin/project/list" />}
            />
            <Route path="/admin/project/list" element={<ProjectList />} />
            <Route path="/admin/project/:id" element={<ProjectDetails />} />
          </Route>
          <Route path="/admin/teams" element={<TeamsLayout />}>
            <Route
              path="/admin/teams"
              element={<Navigate replace to="/admin/teams/list" />}
            />
            <Route path="/admin/teams/list" element={<TeamsList />} />
            <Route path="/admin/teams/add" element={<TeamsAdd />} />
            <Route path="/admin/teams/:id" element={<TeamsAdd />} />
          </Route>
          <Route path="/admin/popupmanagement" element={<PopupLayout />}>
            <Route
              path="/admin/popupmanagement"
              element={<Navigate replace to="/admin/popupmanagement/list" />}
            />
            <Route path="/admin/popupmanagement/list" element={<PopupList />} />
            <Route path="/admin/popupmanagement/add" element={<PopupAdd />} />
            <Route path="/admin/popupmanagement/:id" element={<PopupAdd />} />
          </Route>
          <Route path="/admin/searchengine" element={<SearchEngineLayout />}>
            <Route
              path="/admin/searchengine"
              element={<Navigate replace to="/admin/searchengine/list" />}
            />
            <Route
              path="/admin/searchengine/list"
              element={<SearchEngineList />}
            />
            <Route
              path="/admin/searchengine/add"
              element={<SearchEngineAdd />}
            />
            <Route
              path="/admin/searchengine/:id"
              element={<SearchEngineAdd />}
            />
          </Route>
          <Route path="/admin/homepage" element={<HomePageLayout />}>
            <Route
              path="/admin/homepage"
              element={<Navigate replace to="/admin/homepage" />}
            />
            
          </Route>
        </Route>
      </Routes>
    </main>
  );
};

export default Adminroutes;
