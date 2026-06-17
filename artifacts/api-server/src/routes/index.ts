import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import servicesRouter from "./services";
import menuRouter from "./menu";
import galleryRouter from "./gallery";
import contactRouter from "./contact";
import statsRouter from "./stats";
import adminAuthRouter from "./adminAuth";
import shopRouter from "./shop";
import themeRouter from "./theme";

const router: IRouter = Router();

router.use(healthRouter);
router.use(adminAuthRouter);
router.use(bookingsRouter);
router.use(servicesRouter);
router.use(menuRouter);
router.use(galleryRouter);
router.use(contactRouter);
router.use(statsRouter);
router.use(shopRouter);
router.use(themeRouter);

export default router;
