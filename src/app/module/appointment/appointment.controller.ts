import httpStatus from "http-status";
import { sendResponse } from "../../utils/sendResponse";
import { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import { AppointmentService } from "./appointment.service";

const bookAppointment = catchAsync(async (req: Request, res: Response) => {
  const result = await AppointmentService.bookAppointment();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Appointment booked successfully",
    data: result,
  });
});

const bookAppointmentCallback = catchAsync(
  async (req: Request, res: Response) => {
    const { bkashExecutePaymentResult, redirectUrl } =
      await AppointmentService.bookAppointmentCallback(req.query);
    console.log("bkashExecutePaymentResult", bkashExecutePaymentResult);
    res.redirect(redirectUrl);
  },
);

export const AppointmentController = {
  bookAppointment,
  bookAppointmentCallback,
};
