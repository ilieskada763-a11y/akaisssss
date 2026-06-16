import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContentService {
  constructor(private prisma: PrismaService) {}

  listAnime() {
    return this.prisma.anime.findMany({ include: { seasons: { include: { episodes: true } }, genres: true } });
  }

  findAnime(slug: string) {
    return this.prisma.anime.findUnique({ where: { slug }, include: { genres: true, seasons: { include: { episodes: true } } } });
  }

  createAnime(data: any) {
    return this.prisma.anime.create({
      data: {
        title: data.title,
        slug: data.slug,
        synopsis: data.synopsis,
        posterUrl: data.posterUrl,
        releaseYear: data.releaseYear,
        genres: {
          connectOrCreate: data.genres.map((name: string) => ({
            where: { slug: name.toLowerCase().replace(/\s+/g, '-') },
            create: { name, slug: name.toLowerCase().replace(/\s+/g, '-') }
          }))
        }
      }
    });
  }

  updateAnime(id: string, data: any) {
    return this.prisma.anime.update({ where: { id }, data });
  }

  deleteAnime(id: string) {
    return this.prisma.anime.delete({ where: { id } });
  }

  addEpisode(seasonId: string, data: any) {
    return this.prisma.episode.create({
      data: {
        seasonId,
        title: data.title,
        description: data.description,
        videoUrl: data.videoUrl,
        runtime: data.runtime,
        episodeNumber: data.episodeNumber
      }
    });
  }

  async recordWatch(userId: string, episodeId: string, progress: number) {
    return this.prisma.watchHistory.upsert({
      where: { userId_episodeId: { userId, episodeId } },
      create: { userId, episodeId, progress },
      update: { progress }
    });
  }

  async nextEpisode(currentEpisodeId: string) {
    const current = await this.prisma.episode.findUnique({ where: { id: currentEpisodeId }, include: { season: true } });
    if (!current) return null;
    const nextEpisode = await this.prisma.episode.findFirst({
      where: { seasonId: current.seasonId, episodeNumber: current.episodeNumber + 1 }
    });
    if (nextEpisode) return nextEpisode;
    return this.prisma.episode.findFirst({
      where: { season: { animeId: current.season.animeId }, episodeNumber: 1 },
      orderBy: { createdAt: 'asc' }
    });
  }
}
