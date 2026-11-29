import { RequestHandler } from "express";
import mongoose from "mongoose";
import { StatusCodes } from "http-status-codes";
import { Category } from "../category-model";
import { Product } from "../../product/product-model";

export const deleteCategory: RequestHandler<{ id: string }> = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                message: "معرّف القسم غير صالح",
            });
        }

        const category = await Category.findById(id);
        if (!category) {
            return res.status(StatusCodes.NOT_FOUND).json({
                message: "القسم غير موجود",
            });
        }

        const linkedProductsCount = await Product.countDocuments({ categoryID: id });
        if (linkedProductsCount > 0) {
            return res.status(StatusCodes.BAD_REQUEST).json({
                message: `لا يمكن حذف هذا القسم لوجود ${linkedProductsCount} منتج مرتبط به. يرجى نقل المنتجات لقسم آخر أو حذفها أولاً، أو استخدم خيار التعطيل.`,
            });
        }

        await Category.findByIdAndDelete(id);

        return res.status(StatusCodes.OK).json({
            message: "تم حذف القسم بنجاح",
        });
    } catch (err) {
        next(err);
    }
};

