import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ContentService } from './content.service';

class CreateAnimeDto {
  title!: string;
  slug!: string;
  synopsis!: string;
  posterUrl!: string;
  releaseYear!: number;
  genres!: string[];
}

class UpdateAnimeDto {
  title?: string;
  synopsis?: string;
  posterUrl?: string;
  releaseYear?: number;
}

class CreateEpisodeDto {
  title!: string;
  description!: string;
  videoUrl!: string;
  runtime!: number;
  episodeNumber!: number;
}

class WatchRecordDto {
  userId!: string;
  episodeId!: string;
  progress!: number;
}

@Controller('api/content')
export class ContentController {
  constructor(private contentService: ContentService) {}

  @Get('anime')
  listAnime() {
    return this.contentService.listAnime();
  }

  @Get('anime/:slug')
  getAnime(@Param('slug') slug: string) {
    return this.contentService.findAnime(slug);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles('OWNER', 'ADMIN')
  @Post('anime')
  createAnime(@Body() payload: CreateAnimeDto) {
    return this.contentService.createAnime(payload);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles('OWNER', 'ADMIN')
  @Patch('anime/:id')
  updateAnime(@Param('id') id: string, @Body() payload: UpdateAnimeDto) {
    return this.contentService.updateAnime(id, payload);
  }

  @UseGuards(JwtGuard, RolesGuard)
  @Roles('OWNER', 'ADMIN')
  @Post('seasons/:seasonId/episode')
  addEpisode(@Param('seasonId') seasonId: string, @Body() payload: CreateEpisodeDto) {
    return this.contentService.addEpisode(seasonId, payload);
  }

  @Post('watch')
  recordWatch(@Body() payload: WatchRecordDto) {
    return this.contentService.recordWatch(payload.userId, payload.episodeId, payload.progress);
  }

  @Get('next/:episodeId')
  nextEpisode(@Param('episodeId') episodeId: string) {
    return this.contentService.nextEpisode(episodeId);
  }
}
