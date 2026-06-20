import { EditAboutUs } from "@/features/ManageAboutUs";
import { PortfolioAdminContent } from "@/features/ManagePortfolio";
import { ContactsAdmin } from "@/features/ContactsAdmin";
import { ServicesAdminPage } from "@/features/ServicesAdmin";
import { ReviewsAdminPage } from "@/features/ReviewsAdmin";

export const defaultFeature = "about";

export const editFeaturesMap = {
    about: <EditAboutUs />,
    portfolio: <PortfolioAdminContent />,
    servicesAndPrices: <ServicesAdminPage />,
    review: <ReviewsAdminPage />,
    contacts: <ContactsAdmin />
};