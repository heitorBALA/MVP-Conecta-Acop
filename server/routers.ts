import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import * as db from "./db";

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  events: router({
    list: publicProcedure.query(() => {
      return db.getEvents();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => {
      return db.getEventById(input.id);
    }),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        date: z.date(),
        location: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        imageUrl: z.string().optional(),
      }))
      .mutation(({ ctx, input }) => {
        return db.createEvent({
          ...input,
          userId: ctx.user.id,
        });
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        date: z.date().optional(),
        location: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        imageUrl: z.string().optional(),
      }))
      .mutation(({ input }) => {
        const { id, ...data } = input;
        return db.updateEvent(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => {
        return db.deleteEvent(input.id);
      }),
  }),

  locations: router({
    list: publicProcedure.query(() => {
      return db.getLocations();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => {
      return db.getLocationById(input.id);
    }),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        latitude: z.string().min(1),
        longitude: z.string().min(1),
        category: z.string().optional(),
      }))
      .mutation(({ ctx, input }) => {
        return db.createLocation({
          ...input,
          userId: ctx.user.id,
        });
      }),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        latitude: z.string().optional(),
        longitude: z.string().optional(),
        category: z.string().optional(),
      }))
      .mutation(({ input }) => {
        const { id, ...data } = input;
        return db.updateLocation(id, data);
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => {
        return db.deleteLocation(input.id);
      }),
  }),

  cityHistory: router({
    list: publicProcedure.query(() => {
      return db.getCityHistory();
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(({ input }) => {
      return db.getCityHistoryById(input.id);
    }),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        year: z.string().optional(),
        imageUrl: z.string().optional(),
      }))
      .mutation(({ input }) => {
        return db.createCityHistory(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;
