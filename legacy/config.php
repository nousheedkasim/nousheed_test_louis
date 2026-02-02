<?php
/**
 * Database Configuration File
 *
 * Use your own credentials and database names.
 */

$MAIN_DB_CONFIG = [
    'host'     => 'localhost',
    'username' => 'your_username',
    'password' => 'your_password',
    'dbname'   => 'your_main_db',
];

/**
 * Create a mysqli connection from a config array.
 *
 * @param array $config
 * @return mysqli
 * @throws Exception
 */
function createDbConnection(array $config): mysqli
{
    $con = mysqli_connect(
        $config['host'],
        $config['username'],
        $config['password'],
        $config['dbname']
    );

    if (!$con) {
        throw new Exception('Database connection failed');
    }

    mysqli_set_charset($con, 'utf8mb4');

    return $con;
}

/**
 * Get site-specific database configuration.
 *
 * @param int $site_id
 * @return array|false
 */
function getSiteDbConfig(int $site_id)
{
    $site_configs = [
        1 => [
            'host'     => 'localhost',
            'username' => 'site1_user',
            'password' => 'site1_pass',
            'dbname'   => 'site1_db',
        ],
        2 => [
            'host'     => 'localhost',
            'username' => 'site2_user',
            'password' => 'site2_pass',
            'dbname'   => 'site2_db',
        ],
    ];

    return $site_configs[$site_id] ?? false;
}