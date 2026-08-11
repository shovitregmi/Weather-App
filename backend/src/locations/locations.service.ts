import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Location } from "./entities/location.entity";
import { CreateLocationDto } from "./dto/create-location.dto";

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Location)
    private locationsRepository: Repository<Location>,
  ) {}

  async create(userId: string, createLocationDto: CreateLocationDto) {
    const location = this.locationsRepository.create({
      ...createLocationDto,
      userId,
    });
    return this.locationsRepository.save(location);
  }

  async findAll(userId: string) {
    return this.locationsRepository.find({
      where: { userId },
      order: { createdAt: "DESC" },
    });
  }

  async findOne(id: string, userId: string) {
    return this.locationsRepository.findOne({
      where: { id, userId },
    });
  }

  async update(
    id: string,
    userId: string,
    updateLocationDto: CreateLocationDto,
  ) {
    await this.locationsRepository.update({ id, userId }, updateLocationDto);
    return this.findOne(id, userId);
  }

  async remove(id: string, userId: string) {
    const result = await this.locationsRepository.delete({
      id,
      userId,
    });
    return (result.affected ?? 0) > 0;
  }

  async setDefault(id: string, userId: string) {
    await this.locationsRepository.update({ userId }, { isDefault: false });

    await this.locationsRepository.update({ id, userId }, { isDefault: true });

    return this.findOne(id, userId);
  }

  async getDefault(userId: string) {
    return this.locationsRepository.findOne({
      where: { userId, isDefault: true },
    });
  }
}
