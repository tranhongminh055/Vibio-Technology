using MySqlConnector;

namespace VibioTechnology.Services;

public class VibioMySqlService
{
    private readonly string _connectionString;

    public VibioMySqlService(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("MySql")
            ?? Environment.GetEnvironmentVariable("VIBIO_MYSQL_CONN")
            ?? string.Empty;
    }

    public bool IsConfigured => !string.IsNullOrWhiteSpace(_connectionString);

    public async Task<MySqlConnection> OpenConnectionAsync(CancellationToken ct = default)
    {
        if (!IsConfigured)
            throw new InvalidOperationException("Chưa cấu hình chuỗi kết nối MySQL (ConnectionStrings:MySql).");

        var conn = new MySqlConnection(_connectionString);
        await conn.OpenAsync(ct);
        return conn;
    }

    public async Task<(int NightSurvival, int WhiteQueen, int Combos)> GetStockAsync(CancellationToken ct = default)
    {
        await using var conn = await OpenConnectionAsync(ct);
        await using var cmd = new MySqlCommand(@"
            SELECT
                SUM(CASE WHEN product_key = 'night-survival' AND status = 'available' THEN 1 ELSE 0 END) AS ns,
                SUM(CASE WHEN product_key = 'white-queen' AND status = 'available' THEN 1 ELSE 0 END) AS wq
            FROM vibio_premium_codes;", conn);

        await using var reader = await cmd.ExecuteReaderAsync(ct);
        if (await reader.ReadAsync(ct))
        {
            int ns = reader.IsDBNull(0) ? 0 : reader.GetInt32(0);
            int wq = reader.IsDBNull(1) ? 0 : reader.GetInt32(1);
            return (ns, wq, Math.Min(ns, wq));
        }
        return (0, 0, 0);
    }
}

