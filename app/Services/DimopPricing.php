<?php

namespace App\Services;

final class DimopPricing
{
    public static function net(int $source, ?int $limit): int
    {
        if ($source <= 0 || $limit < 0) {
            throw new \InvalidArgumentException('Hibás forrásár vagy keret');
        }
        $percent = match (true) {
            $source < 100000 => 108,
            $source < 250000 => 106,
            $source <= 500000 => 105,
            default => 103,
        };
        $regular = intdiv($source * $percent + 50, 100);
        $minimum = intdiv($source * 103 + 99, 100);
        return $limit !== null && $minimum <= $limit ? min($regular, $limit) : $regular;
    }
}
