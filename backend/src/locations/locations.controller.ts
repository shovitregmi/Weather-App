import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  UseGuards,
  Request,
} from "@nestjs/common";
import { LocationsService } from "./locations.service";
import { CreateLocationDto } from "./dto/create-location.dto";
import { JwtGuard } from "../auth/guards/jwt.guard";

@Controller("api/locations")
@UseGuards(JwtGuard)
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  async create(
    @Request() req: any,
    @Body() createLocationDto: CreateLocationDto,
  ) {
    return this.locationsService.create(req.user.sub, createLocationDto);
  }

  @Get()
  async findAll(@Request() req: any) {
    return this.locationsService.findAll(req.user.sub);
  }

  @Get(":id")
  async findOne(@Request() req: any, @Param("id") id: string) {
    return this.locationsService.findOne(id, req.user.sub);
  }

  @Patch(":id")
  async update(
    @Request() req: any,
    @Param("id") id: string,
    @Body() updateLocationDto: CreateLocationDto,
  ) {
    return this.locationsService.update(id, req.user.sub, updateLocationDto);
  }

  @Delete(":id")
  async remove(@Request() req: any, @Param("id") id: string) {
    return this.locationsService.remove(id, req.user.sub);
  }

  @Patch(":id/default")
  async setDefault(@Request() req: any, @Param("id") id: string) {
    return this.locationsService.setDefault(id, req.user.sub);
  }

  @Get("default/location")
  async getDefault(@Request() req: any) {
    return this.locationsService.getDefault(req.user.sub);
  }
}
